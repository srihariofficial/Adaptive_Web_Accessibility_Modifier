<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1OZMG9uOyFHFnFFw31DX0-kypja9Yb8NS

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a server proxy and set your `GEMINI_API_KEY` for the proxy, and a `VITE_GEMINI_API_KEY` only for quick local testing (not recommended):

    - Create `.env.local` in the project root and add:

       ```
       VITE_GEMINI_API_KEY=your_key_for_quick_testing (optional)
       ```

    - Create a server `.env` (or set environment variable when running the server) with the real key used by the proxy:

       ```
       GEMINI_API_KEY=your_real_gemini_key_here
       ```

    - Start the proxy (it will use `GEMINI_API_KEY` and expose `/api/generate`):

       ```powershell
       npm run server
       ```

    - The frontend is already configured to call `/api/generate` by default. For production, run a secure server-side proxy (avoid exposing keys in client builds) and set `VITE_GEMINI_API_URL` to point to the proxy if different.
3. Run the app:
   `npm run dev`
