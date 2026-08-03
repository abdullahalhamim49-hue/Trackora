const fs = require('fs');
const path = require('path');

const replacements = {
  // Backgrounds
  'bg-[#171A20]': 'bg-[var(--bg-card)]',
  'bg-[#171A20]/50': 'bg-[var(--bg-card)] opacity-90',
  'bg-[#171A1F]': 'bg-[var(--bg-surface)]',
  'bg-[#171A1F]/50': 'bg-[var(--bg-surface)] opacity-90',
  'bg-[#16181D]/95': 'bg-[var(--bg-card)] backdrop-blur-xl',
  'bg-[#181C24]': 'bg-[var(--bg-surface-elevated)]',
  'bg-[#111214]': 'bg-[var(--bg-card)]',
  
  // Text
  'text-[#FFFFFF]': 'text-[var(--text-main)]',
  
  // Borders
  'border-[#2A313B]': 'border-[var(--border-main)]',
  'border-[#10B981]/25': 'border-[var(--accent)]/25',
  'border-[var(--border-subtle)] hover:border-white/10': 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
  'border-[var(--border-subtle)] hover:border-white/20': 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
  
  // Hover & other hardcodes
  'bg-[#22C55E]': 'bg-[var(--accent)]',
  'text-[#22C55E]': 'text-[var(--accent)]',
  'shadow-black/40': 'shadow-sm',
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
