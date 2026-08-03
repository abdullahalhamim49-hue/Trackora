const fs = require('fs');
const file = 'src/components/widgets/DailyPrayersWidget.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/className="flex items-center justify-between border-b border-\[#222836\] pb-3"/g, 'className={`flex items-center justify-between border-b border-[var(--border-subtle)] pb-3`}');
content = content.replace(/className="grid grid-cols-5 gap-1 mb-1 p-2 bg-\[#1A1E29\] rounded-xl border border-\[#2B3244\]"/g, 'className={`grid grid-cols-5 gap-1 mb-1 p-2 bg-[var(--bg-surface-elevated)] rounded-xl border border-[var(--border-subtle)]`}');
content = content.replace(/className="flex items-center justify-between p-3 rounded-xl border border-\[#2B3244\] bg-\[#1A1E29\] hover:border-yellow-500\/30 transition-colors group cursor-pointer"/g, 'className={`flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] hover:border-yellow-500/30 transition-colors group cursor-pointer`}');

fs.writeFileSync(file, content);
