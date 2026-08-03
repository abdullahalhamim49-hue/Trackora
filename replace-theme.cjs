const fs = require('fs');
const path = require('path');

const replacements = {
  // Backgrounds
  'bg-[#16181D]': 'bg-[var(--bg-card)]',
  'bg-[#1C2128]': 'bg-[var(--bg-surface)]',
  'bg-[#1C2028]': 'bg-[var(--bg-surface)]',
  'bg-[#141416]': 'bg-[var(--bg-main)]',
  'bg-[#14161B]': 'bg-[var(--bg-card)]',
  'bg-[#111111]': 'bg-[var(--bg-card)]',
  'bg-[#121418]': 'bg-[var(--bg-card)]',
  'bg-[#0B0B0D]': 'bg-[var(--bg-main)]',
  'bg-[#0F1115]': 'bg-[var(--bg-main)]',
  'bg-[#1A1A1A]': 'bg-[var(--bg-surface)]',
  'bg-[#27272A]': 'bg-[var(--bg-surface-elevated)]',
  
  // Translucent Backgrounds
  'bg-white/5': 'bg-[var(--bg-surface)]',
  'bg-white/10': 'bg-[var(--border-subtle)]',
  'bg-black/20': 'bg-[var(--bg-surface)]',
  'bg-black/40': 'bg-[var(--bg-surface-elevated)]',
  'bg-black/60': 'bg-black/60', // overlays
  'bg-black/80': 'bg-black/80', // overlays
  
  // Text
  'text-white': 'text-[var(--text-main)]',
  'text-[#A1A1AA]': 'text-[var(--text-secondary)]',
  'text-zinc-300': 'text-[var(--text-secondary)]',
  'text-zinc-400': 'text-[var(--text-muted)]',
  'text-zinc-500': 'text-[var(--text-muted)]',
  
  // Borders
  'border-white/5': 'border-[var(--border-subtle)]',
  'border-white/10': 'border-[var(--border-subtle)]',
  'border-white/20': 'border-[var(--border-strong)]',
  'border-[#27272A]': 'border-[var(--border-main)]',
  'border-[#2A313C]': 'border-[var(--border-main)]',
  
  // Hovers
  'hover:bg-white/5': 'hover:bg-[var(--bg-surface-elevated)]',
  'hover:bg-white/10': 'hover:bg-[var(--border-subtle)]',
  'hover:text-white': 'hover:text-[var(--text-main)]',
};

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // We need to match whole words/classes to avoid partial replacements
  for (const [key, value] of Object.entries(replacements)) {
    // Regex to match the class exactly, ensuring it's surrounded by spaces, quotes, or backticks
    const escapedKey = key.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(?<=["'\\\`\\s])${escapedKey}(?=["'\\\`\\s])`, 'g');
    content = content.replace(regex, value);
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
