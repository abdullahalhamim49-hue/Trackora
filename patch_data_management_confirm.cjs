const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

if (!content.includes('deleteConfirmText')) {
  content = content.replace(
    "const [showConfirm, setShowConfirm] = useState<{title: string; message: string; action: () => void; step: number} | null>(null);",
    "const [showConfirm, setShowConfirm] = useState<{title: string; message: string; action: () => void; step: number} | null>(null);\n  const [deleteConfirmText, setDeleteConfirmText] = useState('');\n  const [isExecuting, setIsExecuting] = useState(false);\n  const [executeSuccess, setExecuteSuccess] = useState(false);"
  );
}

const executeTarget = `const executeConfirm = () => {
    if (showConfirm?.step === 1) {
      setShowConfirm({ ...showConfirm, step: 2, message: 'Are you absolutely sure? This action is permanent and cannot be undone.' });
    } else if (showConfirm?.step === 2) {
      showConfirm.action();
      setShowConfirm(null);
    }
  };`;

const executeReplacement = `const executeConfirm = async () => {
    if (showConfirm?.step === 1) {
      setShowConfirm({ ...showConfirm, step: 2, message: 'Type DELETE to confirm this permanent action.' });
      setDeleteConfirmText('');
    } else if (showConfirm?.step === 2) {
      if (deleteConfirmText !== 'DELETE') return;
      setIsExecuting(true);
      
      // Simulate loading animation step
      await new Promise(r => setTimeout(r, 1500));
      
      showConfirm.action();
      setIsExecuting(false);
      setExecuteSuccess(true);
      
      setTimeout(() => {
        setExecuteSuccess(false);
        setShowConfirm(null);
      }, 2000);
    }
  };`;
content = content.replace(executeTarget, executeReplacement);

const confirmModalTarget = `<AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#121418] border border-white/10 rounded-[32px] p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-rose-500/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className={\`p-4 rounded-full border \${showConfirm.step === 2 ? 'bg-red-500/20 border-red-500/30 text-red-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}\`}>
                  {showConfirm.step === 2 ? <AlertCircle className="w-10 h-10" /> : <AlertTriangle className="w-10 h-10" />}
                </div>
                <div>
                  <h3 className="text-xl font-black text-white tracking-tight">{showConfirm.title}</h3>
                  <p className={\`mt-2 text-sm font-medium \${showConfirm.step === 2 ? 'text-red-400' : 'text-zinc-400'}\`}>
                    {showConfirm.message}
                  </p>
                </div>
                
                <div className="w-full space-y-3 mt-4">
                  <button 
                    onClick={executeConfirm}
                    className={\`w-full py-4 rounded-2xl font-black text-sm transition-colors shadow-lg \${showConfirm.step === 2 ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20' : 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30'}\`}
                  >
                    {showConfirm.step === 2 ? 'Yes, I am completely sure' : 'Proceed'}
                  </button>
                  <button 
                    onClick={() => setShowConfirm(null)}
                    className="w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>`;

const confirmModalReplacement = `<AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#121418] border border-white/10 rounded-[32px] p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-rose-500/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                
                {isExecuting ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <RefreshCw className="w-12 h-12 text-rose-500 animate-spin mb-4" />
                    <h3 className="text-lg font-bold text-white">Wiping Data...</h3>
                  </div>
                ) : executeSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Action Completed</h3>
                    <p className="text-sm text-zinc-400 mt-2">The system has been updated.</p>
                  </div>
                ) : (
                  <>
                    <div className={\`p-4 rounded-full border \${showConfirm.step === 2 ? 'bg-red-500/20 border-red-500/30 text-red-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}\`}>
                      {showConfirm.step === 2 ? <AlertCircle className="w-10 h-10" /> : <AlertTriangle className="w-10 h-10" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white tracking-tight">{showConfirm.title}</h3>
                      <p className={\`mt-2 text-sm font-medium \${showConfirm.step === 2 ? 'text-red-400' : 'text-zinc-400'}\`}>
                        {showConfirm.message}
                      </p>
                    </div>
                    
                    {showConfirm.step === 2 && (
                      <div className="w-full mt-4">
                        <input
                          type="text"
                          value={deleteConfirmText}
                          onChange={(e) => setDeleteConfirmText(e.target.value)}
                          placeholder="Type DELETE"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-center text-white font-black tracking-widest uppercase focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    )}
                    
                    <div className="w-full space-y-3 mt-4">
                      <button 
                        onClick={executeConfirm}
                        disabled={showConfirm.step === 2 && deleteConfirmText !== 'DELETE'}
                        className={\`w-full py-4 rounded-2xl font-black text-sm transition-colors shadow-lg \${
                          showConfirm.step === 2 
                            ? deleteConfirmText === 'DELETE' 
                              ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20' 
                              : 'bg-red-500/50 text-white/50 cursor-not-allowed'
                            : 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30'
                        }\`}
                      >
                        {showConfirm.step === 2 ? 'Permanently Delete' : 'Proceed'}
                      </button>
                      <button 
                        onClick={() => setShowConfirm(null)}
                        className="w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>`;

content = content.replace(confirmModalTarget, confirmModalReplacement);
fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
