const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

const securityStart = `{/* SECURITY */}`;
const securitySection = `{/* SECURITY */}
        <section className="bg-[#111111] border border-white/5 rounded-[28px] p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row gap-8">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-zinc-800 border border-white/10 rounded-full shrink-0 relative">
                <div className="absolute inset-0 bg-white/5 rounded-full animate-ping opacity-20" />
                <Lock className="w-6 h-6 text-zinc-300" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Security & Status</h3>
                <p className="text-zinc-400 text-xs font-medium">Your data is securely encrypted.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Account Status</div>
                <div className="text-sm font-bold text-emerald-400 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Protected</div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Cloud Status</div>
                <div className="text-sm font-bold text-indigo-400 flex items-center gap-1.5"><Cloud className="w-4 h-4" /> Connected</div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Last Backup</div>
                <div className="text-sm font-bold text-white truncate">Today, 10:42 AM</div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Last Restore</div>
                <div className="text-sm font-bold text-white truncate">Never</div>
              </div>
            </div>
          </div>
        </section>`;

// Replace from {* SECURITY *} to {* DATA RESET *}
const startIdx = content.indexOf('{/* SECURITY */}');
const endIdx = content.indexOf('{/* DATA RESET */}');
if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + securitySection + '\n\n        ' + content.substring(endIdx);
  fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
}
