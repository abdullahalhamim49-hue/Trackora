const fs = require('fs');
let content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

// 1. Add states
const stateCode = `const [isRankModalOpen, setIsRankModalOpen] = useState(false);`;
const newStateCode = `const [isRankModalOpen, setIsRankModalOpen] = useState(false);
  const [showRankUpOverlay, setShowRankUpOverlay] = useState(false);
  const { totalMissions, currentRank, nextRank, currentRankIndex } = useMemo(() => calculateUserRank(targets), [targets]);
  const previousRankIndexRef = useRef(currentRankIndex);

  useEffect(() => {
    if (currentRankIndex > previousRankIndexRef.current) {
      setShowRankUpOverlay(true);
      const timer = setTimeout(() => setShowRankUpOverlay(false), 5000);
      previousRankIndexRef.current = currentRankIndex;
      return () => clearTimeout(timer);
    }
    previousRankIndexRef.current = currentRankIndex;
  }, [currentRankIndex]);`;

content = content.replace(
  "const [isRankModalOpen, setIsRankModalOpen] = useState(false);\n\n  const { totalMissions, currentRank, nextRank } = useMemo(() => calculateUserRank(targets), [targets]);",
  newStateCode
);


// 2. Add Overlay
const overlayStart = `{/* RANK UP FULL SCREEN OVERLAY */}
      <AnimatePresence>
        {showRankUpOverlay && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-4"
            onClick={() => setShowRankUpOverlay(false)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                transition: { 
                  type: 'spring', 
                  stiffness: 300, 
                  damping: 25,
                  delay: 0.1
                }
              }}
              exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }}
              className="relative overflow-hidden rounded-[32px] bg-[#121418] border border-white/10 shadow-2xl p-8 sm:p-12 max-w-sm w-full text-center flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={\`absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 blur-[80px] opacity-20 rounded-full \${currentRank.bgFill}\`} />
              
              <motion.div
                initial={{ rotate: -20, scale: 0.5 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                className={\`p-6 rounded-[28px] \${currentRank.bgColor} \${currentRank.borderColor} border-2 shadow-2xl \${currentRank.glow} mb-6 relative z-10\`}
              >
                <RankIcon className={\`w-16 h-16 \${currentRank.color}\`} />
              </motion.div>
              
              <div className="relative z-10 space-y-3">
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em]"
                >
                  Rank Achieved
                </motion.p>
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className={\`text-4xl sm:text-5xl font-black \${currentRank.color} drop-shadow-md tracking-tight\`}
                >
                  {currentRank.name}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-zinc-400 mt-4 max-w-[260px] mx-auto text-sm leading-relaxed"
                >
                  Outstanding dedication. You've completed enough daily missions to unlock a new premium rank.
                </motion.p>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                onClick={() => setShowRankUpOverlay(false)}
                className="mt-8 px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white text-sm font-bold transition-colors border border-white/10 w-full"
              >
                Continue
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RANK BOTTOM SHEET / MODAL */}`;
      
content = content.replace("{/* RANK BOTTOM SHEET / MODAL */}", overlayStart);

fs.writeFileSync('src/components/views/HomeView.tsx', content);
