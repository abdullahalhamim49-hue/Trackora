const fs = require('fs');
let content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

const oldBtn = `<AnimatePresence mode="popLayout">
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

const newBtn = `<div className="relative">
              {/* Lottie-style glow burst on rank change */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={\`glow-\${currentRank.id}\`}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={\`absolute inset-0 rounded-full blur-md \${currentRank.bgFill} pointer-events-none z-0\`}
                />
              </AnimatePresence>

              <AnimatePresence mode="popLayout">
                <motion.button
                  layout
                  key={currentRank.id}
                  initial={{ scale: 0.8, opacity: 0, y: 15 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      type: 'spring', 
                      stiffness: 500, 
                      damping: 18,
                      mass: 0.8
                    }
                  }}
                  exit={{ scale: 0.8, opacity: 0, y: -15, transition: { duration: 0.2 } }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsRankModalOpen(true)}
                  className={\`relative z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full \${currentRank.bgColor} \${currentRank.borderColor} border \${currentRank.glow} transition-colors duration-300 origin-center overflow-hidden\`}
                >
                  {/* Sweep shimmer effect */}
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
                    className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 pointer-events-none"
                  />

                  <motion.div
                    initial={{ rotate: -30, scale: 0.5 }}
                    animate={{ rotate: [0, -20, 15, -10, 0], scale: [1, 1.3, 1.1, 1.05, 1] }}
                    transition={{ 
                      duration: 0.7, 
                      delay: 0.05,
                      ease: "easeOut"
                    }}
                  >
                    <RankIcon className={\`\${isHeaderCollapsed ? 'w-3.5 h-3.5' : 'w-4 h-4'} \${currentRank.color}\`} />
                  </motion.div>
                  <span className={\`font-bold \${currentRank.color} \${isHeaderCollapsed ? 'text-[10px]' : 'text-xs'} transition-all duration-200\`}>
                    {currentRank.name}
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>`;

content = content.replace(oldBtn, newBtn);

fs.writeFileSync('src/components/views/HomeView.tsx', content);
