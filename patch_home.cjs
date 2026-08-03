const fs = require('fs');
let content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

// 1. Add state for Rank Modal and Rank Calculation
content = content.replace(
  "const [isNotificationOpen, setIsNotificationOpen] = useState(false);",
  "const [isNotificationOpen, setIsNotificationOpen] = useState(false);\n  const [isRankModalOpen, setIsRankModalOpen] = useState(false);\n\n  const { totalMissions, currentRank, nextRank } = useMemo(() => calculateUserRank(targets), [targets]);\n  const RankIcon = currentRank.icon;\n"
);

// 2. Add Rank Badge in the Right area
const rightAreaCode = `{/* Right: Notification Button */}
            <div className="shrink-0 flex items-center">`;
const newRightAreaCode = `{/* Right: Rank Badge & Notification */}
            <div className="shrink-0 flex items-center gap-2">
              <button
                onClick={() => setIsRankModalOpen(true)}
                className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-full \${currentRank.bgColor} \${currentRank.borderColor} border \${currentRank.glow} transition-all duration-200 hover:scale-105 active:scale-95\`}
              >
                <RankIcon className={\`\${isHeaderCollapsed ? 'w-3.5 h-3.5' : 'w-4 h-4'} \${currentRank.color}\`} />
                <span className={\`font-bold \${currentRank.color} \${isHeaderCollapsed ? 'text-[10px]' : 'text-xs'}\`}>
                  {currentRank.name}
                </span>
              </button>
              
              {/* Notification Button */}`;
content = content.replace(rightAreaCode, newRightAreaCode);

// 3. Add Rank Modal inside AnimatePresence before or after Notifications Drawer
const notificationsModalStart = `{/* NOTIFICATIONS DRAWER / MODAL */}`;
const rankModalCode = `{/* RANK BOTTOM SHEET / MODAL */}
      <AnimatePresence>
        {isRankModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-[#16181D] border border-[#2A2F38] w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl relative"
            >
              <div className={\`absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 blur-[64px] opacity-20 rounded-full \${currentRank.bgFill}\`} />
              
              <div className="relative z-10 p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white">Your Rank</h3>
                  <button 
                    onClick={() => setIsRankModalOpen(false)}
                    className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={\`p-5 rounded-[24px] \${currentRank.bgColor} \${currentRank.borderColor} border shadow-lg \${currentRank.glow}\`}>
                    <RankIcon className={\`w-14 h-14 \${currentRank.color}\`} />
                  </div>
                  <div>
                    <h4 className={\`text-3xl font-black \${currentRank.color} tracking-tight drop-shadow-sm\`}>{currentRank.name}</h4>
                    <p className="text-sm text-zinc-400 mt-1">Complete daily missions to rank up.</p>
                  </div>
                </div>

                <div className="space-y-3 bg-black/40 rounded-2xl p-4 border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400 font-medium">Daily Completed</span>
                    <span className="text-white font-bold">{totalMissions} <span className="text-zinc-600">/ {nextRank ? nextRank.req : currentRank.req}</span></span>
                  </div>
                  
                  <div className="h-3 w-full bg-[#16181D] rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: \`\${nextRank ? Math.min(100, Math.round((totalMissions / nextRank.req) * 100)) : 100}%\` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={\`absolute top-0 left-0 h-full rounded-full \${currentRank.bgFill}\`}
                    >
                      <div className="w-full h-full bg-gradient-to-b from-white/20 to-transparent" />
                    </motion.div>
                  </div>
                  
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-zinc-500">
                      {nextRank ? \`\${nextRank.req - totalMissions} left to rank up\` : 'Max rank achieved'}
                    </span>
                    {nextRank && (
                      <span className={\`\${nextRank.color}\`}>Next: {nextRank.name}</span>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setIsRankModalOpen(false);
                    setActiveTab('insights');
                  }}
                  className="w-full h-12 rounded-2xl bg-white text-black font-bold flex items-center justify-center hover:bg-zinc-200 transition-colors"
                >
                  View Full Rank Progress
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* NOTIFICATIONS DRAWER / MODAL */}`;
content = content.replace(notificationsModalStart, rankModalCode);

fs.writeFileSync('src/components/views/HomeView.tsx', content);
