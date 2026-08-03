const fs = require('fs');
const path = require('path');

const replacements = {
  // Backgrounds
  'bg-[#0B0B0D]/95': 'bg-[var(--bg-main)] backdrop-blur-xl',
  'bg-[#13161B]': 'bg-[var(--bg-surface-elevated)]',
  'bg-[#111317]': 'bg-[var(--bg-card)]',
  'bg-[#1D2128]': 'bg-[var(--bg-surface-elevated)]',
  'bg-[#181C1E]': 'bg-[var(--bg-surface)]',
  'bg-[#181C24]': 'bg-[var(--bg-surface)]',
  
  // Borders
  'border-[#262A33]': 'border-[var(--border-main)]',
  'border-[#353B47]': 'border-[var(--border-strong)]',
  'border-[#374151]': 'border-[var(--border-main)]',
  'border-[#2A2F38]': 'border-[var(--border-main)]',
  'border-[#2B3332]': 'border-[var(--border-main)]',
  'border-emerald-500/40': 'border-[var(--accent)]/40',
  'border-emerald-500': 'border-[var(--accent)]',
  
  // Focus & Accent
  'focus:border-[#22C55E]': 'focus:border-[var(--accent)]',
  'focus:bg-[#1D2128]': 'focus:bg-[var(--bg-surface-elevated)]',
  
  // Text
  'text-zinc-600': 'text-[var(--text-muted)]',
  'text-zinc-700': 'text-[var(--text-muted)]',
  'text-zinc-800': 'text-[var(--text-muted)]',
  'text-zinc-900': 'text-[var(--text-main)]',
  'text-zinc-200': 'text-[var(--text-main)]',
  'text-zinc-300': 'text-[var(--text-secondary)]',
  'text-zinc-400': 'text-[var(--text-secondary)]',
  'text-zinc-500': 'text-[var(--text-muted)]',
  'text-[#0F1115]': 'text-[var(--text-main)]',
  
  // Hovers
  'hover:border-[#374151]': 'hover:border-[var(--border-strong)]',
  'hover:text-zinc-300': 'hover:text-[var(--text-main)]',
  
};

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Manual fast string replacement
  for (const [key, value] of Object.entries(replacements)) {
    content = content.split(key).join(value);
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

walkDir('./src');
