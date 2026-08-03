const fs = require('fs');
let content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

// replace the button with motion.button
const oldBtn = `<button
                onClick={() => setIsRankModalOpen(true)}
                className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-full \${currentRank.bgColor} \${currentRank.borderColor} border \${currentRank.glow} transition-all duration-200 hover:scale-105 active:scale-95\`}
              >
                <RankIcon className={\`\${isHeaderCollapsed ? 'w-3.5 h-3.5' : 'w-4 h-4'} \${currentRank.color}\`} />
                <span className={\`font-bold \${currentRank.color} \${isHeaderCollapsed ? 'text-[10px]' : 'text-xs'}\`}>
                  {currentRank.name}
                </span>
              </button>`;

const newBtn = `<motion.button
                layout
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                key={currentRank.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsRankModalOpen(true)}
                className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-full \${currentRank.bgColor} \${currentRank.borderColor} border \${currentRank.glow} transition-colors duration-300\`}
              >
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <RankIcon className={\`\${isHeaderCollapsed ? 'w-3.5 h-3.5' : 'w-4 h-4'} \${currentRank.color}\`} />
                </motion.div>
                <span className={\`font-bold \${currentRank.color} \${isHeaderCollapsed ? 'text-[10px]' : 'text-xs'} transition-all duration-200\`}>
                  {currentRank.name}
                </span>
              </motion.button>`;

content = content.replace(oldBtn, newBtn);

fs.writeFileSync('src/components/views/HomeView.tsx', content);
