
export type AccessibilityMode = 'default' | 'dyslexia' | 'adhd' | 'high-contrast' | 'reading';

export interface AccessibilitySettings {
  mode: AccessibilityMode;
  fontSize: number; // Base pixel size (default 16)
  fontWeight: number; // 100-900 (default 400)
  lineSpacing: number; // Multiplier (default 1.5)
  letterSpacing: number; // px (default 0)
  fontFamily: string;
  showImages: boolean;
  highlightLinks: boolean;
  readingRuler: boolean; // For ADHD/Dyslexia tracking
  stopAnimations: boolean; // ADHD reduced motion
  hideSidebar: boolean; // ADHD distraction removal
}

export interface SimplifiedContentResponse {
  summary: string;
  simplifiedText: string;
}

export interface SidebarItem {
  title: string;
  snippet: string;
}

export interface WebPageContent {
  title: string;
  category: string;
  author: string;
  date: string;
  mainImageKeyword: string; // Used to fetch a relevant placeholder
  contentHtml: string; // The main article body in HTML format
  sidebarItems: SidebarItem[];
  relatedLinks: string[];
}
