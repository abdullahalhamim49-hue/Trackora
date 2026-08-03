with open('src/index.css', 'r') as f:
    content = f.read()

new_css = """@import "tailwindcss";

@layer base {
  :root {
    --font-en: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", sans-serif;
    --font-bn: 'Hind Siliguri', 'Noto Sans Bengali', sans-serif;
    
    /* Muted Dark Theme (Minimalist) */
    --bg-main: #0F1115;
    --bg-surface: #171A1F;
    --bg-surface-elevated: #1C1F26;
    --bg-card: #1C1F26;
    --bg-card-hover: #2A2F38;
    --bg-card-elevated: #2A2F38;
    --bg-muted: #171A1F;
    
    --border-main: #2A2F38;
    --border-strong: #3F4654;
    --border-subtle: rgba(42, 47, 56, 0.5);
    
    --text-main: #F2F2F2;
    --text-muted: #A0A7B4;
    --text-light: #6B7280;
    
    --accent-primary: #4CAF50;
    --accent-hover: #388E3C;
    --accent-light: rgba(76, 175, 80, 0.15);
    
    --shadow-main: 0 4px 20px -4px rgba(0, 0, 0, 0.4);
    --shadow-elevated: 0 10px 40px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.02);
  }

  .dark {
    /* Same Theme (Force Dark Mode styling) */
    --bg-main: #0F1115;
    --bg-surface: #171A1F;
    --bg-surface-elevated: #1C1F26;
    --bg-card: #1C1F26;
    --bg-card-hover: #2A2F38;
    --bg-card-elevated: #2A2F38;
    --bg-muted: #171A1F;
    
    --border-main: #2A2F38;
    --border-strong: #3F4654;
    --border-subtle: rgba(42, 47, 56, 0.5);
    
    --text-main: #F2F2F2;
    --text-muted: #A0A7B4;
    --text-light: #6B7280;
    
    --accent-primary: #4CAF50;
    --accent-hover: #388E3C;
    --accent-light: rgba(76, 175, 80, 0.15);
    
    --shadow-main: 0 4px 20px -4px rgba(0, 0, 0, 0.4);
    --shadow-elevated: 0 10px 40px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.02);
  }

  body {
    background-color: var(--bg-main);
    color: var(--text-main);
    font-family: var(--font-en);
    transition: background-color 0.2s ease, color 0.2s ease;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  body.lang-bn {
    font-family: var(--font-bn);
  }
}

/* Custom scrollbars */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(160, 167, 180, 0.25);
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(160, 167, 180, 0.4);
}

/* Safe padding for fixed bottom navigation bar on mobile */
.pb-bottom-nav {
  padding-bottom: 6.5rem;
}
"""

with open('src/index.css', 'w') as f:
    f.write(new_css)
