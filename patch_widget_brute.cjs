const fs = require('fs');
const file = 'src/components/widgets/DailyPrayersWidget.tsx';
let content = fs.readFileSync(file, 'utf8');

// The file has some weird hidden characters or quotes. Let's just fix the whole modal.

content = content.replace(/<div className="fixed inset-0 z-50 flex items-center justify-center p-4[\s\S]*?<\/div>\s*<\/AnimatePresence>/m, function(match) {
  // Let's replace the whole modal string with a clean one
  return `<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-5 shadow-2xl space-y-4 text-white relative"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-yellow-400" />
                  <h4 className="text-sm font-black uppercase tracking-wider text-white">
                    {language === 'bn' ? 'ওয়াক্তের সময় কাস্টমাইজ করুন' : 'Edit Daily Prayer Times'}
                  </h4>
                </div>
                <button
                  onClick={() => setIsEditAllOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1 no-scrollbar">
                {Object.keys(prayerTimes).map((key) => {
                  const p = prayerTimes[key as PrayerKey];
                  return (
                    <div key={key} className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                          {p.icon}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white leading-none">{p.name}</p>
                          <p className="text-xs text-zinc-400 mt-1">{p.type === 'fard' ? 'Fard' : 'Sunnah'}</p>
                        </div>
                      </div>
                      <input
                        type="time"
                        value={p.time24}
                        onChange={(e) => updatePrayerTime(key as PrayerKey, e.target.value)}
                        className="bg-black/50 border border-white/10 text-white text-sm font-bold rounded-lg px-2 py-1.5 focus:outline-none focus:border-yellow-500/50"
                      />
                    </div>
                  );
                })}
              </div>
              
              <div className="pt-2">
                <button
                  onClick={() => setIsEditAllOpen(false)}
                  className="w-full h-12 bg-yellow-500 text-black font-black uppercase tracking-widest rounded-xl hover:bg-yellow-400 transition-colors active:scale-95"
                >
                  {language === 'bn' ? 'সংরক্ষণ করুন' : 'Save Changes'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>`;
});

fs.writeFileSync(file, content);
