const fs = require('fs');
const path = require('path');

const replacements = {
  // Backgrounds
  'bg-[#1A1A1A]': 'bg-[var(--bg-surface)]',
  'hover:bg-[#27272A]': 'hover:bg-[var(--bg-surface-elevated)]',
  'hover:bg-[#1A1A1A]': 'hover:bg-[var(--bg-surface)]',
  'focus:bg-[#1A1A1A]': 'focus:bg-[var(--bg-surface)]',
  'bg-[#F2F2F2]': 'bg-[var(--bg-surface-elevated)]', // Light specific hardcode?
  
  // Text
  'text-[#0F1115]': 'text-[var(--text-main)]',
  'text-[#A1A1AA]/60': 'text-[var(--text-secondary)] opacity-60',
  'hover:text-[#A1A1AA]': 'hover:text-[var(--text-secondary)]',
  
  // Borders
  'focus:border-[#27272A]': 'focus:border-[var(--border-main)]',
  'border-[#27272A]/50': 'border-[var(--border-main)]',
  'border-[#27272A]': 'border-[var(--border-main)]',
  'hover:border-[#27272A]': 'hover:border-[var(--border-main)]',
  
  // Opacity variations
  'bg-white/10': 'bg-[var(--border-subtle)]',
  'bg-white/5': 'bg-[var(--bg-surface)]',
  
  // Others
  'bg-[#1C2128]': 'bg-[var(--bg-surface)]',
  'border-[#2A313C]': 'border-[var(--border-main)]',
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
