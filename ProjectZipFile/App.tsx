
import React, { useState, useEffect } from 'react';
import ControlPanel from './components/ControlPanel';
import SimulatedPage from './components/SimulatedPage';
import { AccessibilitySettings, SimplifiedContentResponse, WebPageContent } from './types';
import { simplifyContent, generatePageContent } from './services/geminiService';

const App: React.FC = () => {
  // Initial Settings
  const [settings, setSettings] = useState<AccessibilitySettings>({
    mode: 'default',
    fontSize: 18,
    fontWeight: 400,
    lineSpacing: 1.6,
    letterSpacing: 0,
    fontFamily: 'Inter, system-ui, sans-serif',
    showImages: true,
    highlightLinks: false,
    readingRuler: false,
    stopAnimations: false,
    hideSidebar: false,
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [simplifiedContent, setSimplifiedContent] = useState<SimplifiedContentResponse | null>(null);
  const [isSimplifying, setIsSimplifying] = useState(false);
  
  // Dynamic Web Content State
  const [isLoadingPage, setIsLoadingPage] = useState(false);
  
  // Navigation History
  const [history, setHistory] = useState<WebPageContent[]>([]);

  // Start with the "Welcome" category to trigger the Search Home View
  const [pageContent, setPageContent] = useState<WebPageContent>({
    title: "AccessiWeb Browser",
    category: "Welcome",
    author: "System",
    date: new Date().toLocaleDateString(),
    mainImageKeyword: "Technology",
    contentHtml: "", 
    sidebarItems: [],
    relatedLinks: []
  });

  // Helper to update settings
  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings(prev => {
      const next = { ...prev, ...newSettings };
      
      // Auto-configure presets based on mode changes
      if (newSettings.mode) {
        switch (newSettings.mode) {
          case 'dyslexia':
            next.fontFamily = '"Comic Sans MS", "Chalkboard SE", sans-serif';
            next.lineSpacing = 2.0;
            next.readingRuler = true;
            next.fontWeight = 500;
            break;
          case 'adhd':
            next.lineSpacing = 1.8;
            next.readingRuler = true;
            next.fontSize = 20;
            next.hideSidebar = true;
            next.stopAnimations = true;
            break;
          case 'high-contrast':
            next.fontSize = 20;
            next.fontWeight = 700;
            next.highlightLinks = true;
            break;
          case 'reading':
            next.fontFamily = 'Georgia, serif';
            next.lineSpacing = 1.8;
            next.fontSize = 20;
            next.hideSidebar = true;
            break;
          case 'default':
            next.fontFamily = 'Inter, system-ui, sans-serif';
            next.fontSize = 18;
            next.fontWeight = 400;
            next.lineSpacing = 1.6;
            next.readingRuler = false;
            next.highlightLinks = false;
            next.stopAnimations = false;
            next.hideSidebar = false;
            break;
        }
      }
      return next;
    });
  };

  // Text to Speech Logic
  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const articleText = document.getElementById('main-article')?.innerText;
      if (articleText) {
        const utterance = new SpeechSynthesisUtterance(articleText);
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    }
  };

  // AI Simplification Logic
  const handleSimplify = async () => {
    if (simplifiedContent) {
        setSimplifiedContent(null); // Toggle off
        return;
    }
    
    setIsSimplifying(true);
    const articleText = document.getElementById('main-article')?.innerText || "";
    const textToProcess = articleText.substring(0, 5000); 
    
    const result = await simplifyContent(textToProcess);
    setSimplifiedContent(result);
    setIsSimplifying(false);
  };

  // Navigation Logic
  const handleNavigate = async (query: string) => {
    if (!query.trim()) return;

    // Save current page to history before navigating away
    if (pageContent.category !== 'Welcome' || history.length === 0) {
       setHistory(prev => [...prev, pageContent]);
    }

    if (query === "Home") {
      setPageContent({
        title: "AccessiWeb Browser",
        category: "Welcome",
        author: "System",
        date: new Date().toLocaleDateString(),
        mainImageKeyword: "Technology",
        contentHtml: "",
        sidebarItems: [],
        relatedLinks: []
      });
      return;
    }
    
    setIsLoadingPage(true);
    setSimplifiedContent(null);
    
    const content = await generatePageContent(query);
    
    setPageContent(content);
    setIsLoadingPage(false);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const previousPage = history[history.length - 1];
    const newHistory = history.slice(0, -1);
    setHistory(newHistory);
    setPageContent(previousPage);
    setSimplifiedContent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  return (
    <div className="relative font-sans text-slate-900 bg-gray-50 dark:bg-slate-950 min-h-screen overflow-x-hidden">
      
      {/* The Control Panel */}
      <ControlPanel 
        settings={settings}
        updateSettings={updateSettings}
        onSpeak={handleSpeak}
        isSpeaking={isSpeaking}
        onSimplify={handleSimplify}
        isSimplifying={isSimplifying}
      />

      {/* The Website Content */}
      <SimulatedPage 
        settings={settings} 
        simplifiedContent={simplifiedContent}
        content={pageContent}
        onNavigate={handleNavigate}
        onBack={handleBack}
        canGoBack={history.length > 0}
        isLoading={isLoadingPage}
      />

      {/* Info Overlay */}
      <div className="fixed bottom-4 left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-lg text-xs max-w-xs z-50 pointer-events-none opacity-50 hover:opacity-100 transition-opacity">
        <p className="font-semibold text-indigo-600 dark:text-indigo-400">Extension Simulator</p>
        <p className="text-slate-500 dark:text-slate-400">
          Search for any site (e.g. "SpaceX", "History of Art") to see dynamic generation.
        </p>
      </div>

    </div>
  );
};

export default App;
