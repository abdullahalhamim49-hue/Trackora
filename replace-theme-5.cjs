const fs = require('fs');
const path = require('path');

const replacements = {
  // Backgrounds
  'bg-[#1B1E24]': 'bg-[var(--bg-surface)]',
  'bg-[#0F1115]/50': 'bg-[var(--bg-main)] opacity-90',
  'bg-[#2A313B]': 'bg-[var(--bg-surface-elevated)]',
  'hover:bg-[#2A313B]': 'hover:bg-[var(--bg-surface-elevated)]',
  'bg-[#16181D]/40': 'bg-[var(--bg-card)] opacity-80',
  'bg-[#214B32]': 'bg-[var(--accent)]/10',
  'hover:bg-[#374151]': 'hover:bg-[var(--border-strong)]',
  
  // Texts
  'text-[#6B7280]': 'text-[var(--text-muted)]',
  'text-[#A1A1AA]': 'text-[var(--text-secondary)]',
  'text-[#232730]': 'text-[var(--bg-surface-elevated)]',
  
  // Borders
  'border-[#22C55E]/20': 'border-[var(--accent)]/20',
  'border-[#22C55E]/50': 'border-[var(--accent)]/50',
  'border-[#2A313B]': 'border-[var(--border-strong)]',
  'hover:border-white/15': 'hover:border-[var(--border-strong)]',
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
