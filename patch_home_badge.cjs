const fs = require('fs');
let content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

const oldBtn = `<motion.button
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

const newBtn = `<AnimatePresence mode="popLayout">
              <motion.button
                layout
                key={currentRank.id}
                initial={{ scale: 0.5, opacity: 0, y: 20, rotate: -15 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1, 
                  y: 0, 
                  rotate: 0,
                  transition: { 
                    type: 'spring', 
                    stiffness: 400, 
                    damping: 15,
                    mass: 0.8
                  }
                }}
                exit={{ scale: 0.5, opacity: 0, y: -20, transition: { duration: 0.2 } }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsRankModalOpen(true)}
                className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-full \${currentRank.bgColor} \${currentRank.borderColor} border \${currentRank.glow} transition-colors duration-300 origin-center\`}
              >
                <motion.div
                  initial={{ rotate: -10, scale: 0.5 }}
                  animate={{ rotate: [0, -15, 15, -10, 0], scale: [1, 1.2, 1.2, 1.1, 1] }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.1,
                    ease: "easeInOut"
                  }}
                >
                  <RankIcon className={\`\${isHeaderCollapsed ? 'w-3.5 h-3.5' : 'w-4 h-4'} \${currentRank.color}\`} />
                </motion.div>
                <span className={\`font-bold \${currentRank.color} \${isHeaderCollapsed ? 'text-[10px]' : 'text-xs'} transition-all duration-200\`}>
                  {currentRank.name}
                </span>
              </motion.button>
            </AnimatePresence>`;

content = content.replace(oldBtn, newBtn);

fs.writeFileSync('src/components/views/HomeView.tsx', content);
