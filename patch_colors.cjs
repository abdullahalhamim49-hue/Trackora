const fs = require('fs');
const file = 'src/utils/subjectColors.ts';
let content = fs.readFileSync(file, 'utf8');

// Replace all non-yellow colors with yellow
content = content.replace(/bg-[a-z]+-500/g, 'bg-yellow-500');
content = content.replace(/bg-[a-z]+-500\/10/g, 'bg-yellow-500/10');
content = content.replace(/border-[a-z]+-500\/30/g, 'border-yellow-500/30');
content = content.replace(/border-[a-z]+-500\/20/g, 'border-yellow-500/20');
content = content.replace(/text-[a-z]+-400/g, 'text-yellow-400');
content = content.replace(/ring-[a-z]+-500/g, 'ring-yellow-500');
content = content.replace(/shadow-[a-z]+-500\/30/g, 'shadow-yellow-500/30');
content = content.replace(/hex: '#[A-F0-9]{6}'/g, "hex: '#FFFF00'");

fs.writeFileSync(file, content);
