const fs = require('fs');
const file = 'src/components/performance/PerformanceCharts.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/#34D399/g, '#FFFF00'); // emerald-400 to Yellow

fs.writeFileSync(file, content);
