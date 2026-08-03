const fs = require('fs');
const file = 'src/components/performance/PerformanceCalendar.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/let bg = 'bg-\[\#1A1A1E\].*?';/g, "let bg = 'bg-transparent';");
content = content.replace(/case 'completed':\s*bg = 'bg-yellow-500\/20';[^;]*;\s*text = 'text-yellow-400 font-bold';\s*break;/g, "case 'completed': bg = 'bg-[#FFFF00]'; text = 'text-black font-bold'; break;");
content = content.replace(/case 'missed':\s*bg = 'bg-red-500\/20';[^;]*;\s*text = 'text-red-400 font-bold';\s*break;/g, "case 'missed': bg = 'bg-[#FF5252]'; text = 'text-white font-bold'; break;");
content = content.replace(/case 'future':\s*bg = 'bg-zinc-800';[^;]*;\s*text = 'text-zinc-300 font-bold';\s*break;/g, "case 'future': bg = 'bg-[#5D6B8C]'; text = 'text-white font-bold'; break;");

content = content.replace(/border = 'ring-2 ring-blue-500 ring-offset-2 ring-offset-\[\#0B0B0D\]';/g, "border = 'border-2 border-[#FFFF00]';");

fs.writeFileSync(file, content);
