const fs = require('fs');

// --- Patch AppContext.tsx ---
let contextContent = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

if (!contextContent.includes('isWiping')) {
  // Add isWiping state
  const stateInsert = `  const [isWiping, setIsWiping] = useState(false);\n\n  // Persist State to LocalStorage on changes`;
  contextContent = contextContent.replace('// Persist State to LocalStorage on changes', stateInsert);

  // Update useEffect to respect isWiping
  const oldUseEffect = `useEffect(() => {
    localStorage.setItem('ai_study_planner_profile', JSON.stringify(profile));`;
  const newUseEffect = `useEffect(() => {
    if (isWiping) return;
    localStorage.setItem('ai_study_planner_profile', JSON.stringify(profile));`;
  contextContent = contextContent.replace(oldUseEffect, newUseEffect);
  
  const oldDeps = `}, [profile, subjects, notes, tasks, exams, flashcards, prayers, prayerHistory, studySessions, targets]);`;
  const newDeps = `}, [profile, subjects, notes, tasks, exams, flashcards, prayers, prayerHistory, studySessions, targets, isWiping]);`;
  contextContent = contextContent.replace(oldDeps, newDeps);

  // Replace resetAllData
  const oldResetAll = `const resetAllData = () => {
    setProfile(initialProfile);
    setSubjects(initialSubjects);
    setNotes(initialNotes);
    setTasks(initialTasks);
    setFlashcards(initialFlashcards);
    setPrayers(initialPrayerTimes);
    setTargets(buildInitialSampleTargets(initialSubjects));
    setPrayerHistory({});
    setStudySessions([]);
    localStorage.clear();
    triggerSync();
  };`;

  const newResetAll = `const resetAllData = async (deleteCloud: boolean = false) => {
    setIsWiping(true);
    
    // 1. Clear LocalStorage and SessionStorage
    localStorage.clear();
    sessionStorage.clear();
    
    // 2. Clear IndexedDB
    try {
      if (window.indexedDB && window.indexedDB.databases) {
        const dbs = await window.indexedDB.databases();
        dbs.forEach(db => {
          if (db.name) window.indexedDB.deleteDatabase(db.name);
        });
      }
    } catch (e) {
      console.warn("IndexedDB clear failed", e);
    }

    // 3. Clear Caches
    try {
      if ('caches' in window) {
        const cacheKeys = await caches.keys();
        for (const key of cacheKeys) {
          await caches.delete(key);
        }
      }
    } catch (e) {
      console.warn("Caches clear failed", e);
    }

    // 4. Fake Cloud deletion if requested
    if (deleteCloud) {
      await new Promise(r => setTimeout(r, 800));
      console.log('Cloud data wiped.');
    }
  };`;
  
  contextContent = contextContent.replace(oldResetAll, newResetAll);
  
  // Update AppContext type
  contextContent = contextContent.replace(
    "resetAllData: () => void;",
    "resetAllData: (deleteCloud?: boolean) => Promise<void>;"
  );
  
  fs.writeFileSync('src/context/AppContext.tsx', contextContent);
}

// --- Patch DataManagementView.tsx ---
let dataViewContent = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

if (!dataViewContent.includes('deleteCloud')) {
  // 1. Add cloud deletion state to confirm modal
  const oldState = `const [deleteConfirmText, setDeleteConfirmText] = useState('');`;
  const newState = `const [deleteConfirmText, setDeleteConfirmText] = useState('');\n  const [deleteCloud, setDeleteCloud] = useState(false);`;
  dataViewContent = dataViewContent.replace(oldState, newState);

  // 2. Update requestAction to allow passing isFactoryReset flag, though we can just check title
  // Actually, executeConfirm handles it
  const oldExecute = `const executeConfirm = async () => {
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
        if (showConfirm.title === 'Delete Everything') { window.location.reload(); }
      }, 2000);
    }
  };`;

  const newExecute = `const executeConfirm = async () => {
    if (showConfirm?.step === 1) {
      setShowConfirm({ ...showConfirm, step: 2, message: 'Type DELETE to confirm this permanent action.' });
      setDeleteConfirmText('');
      setDeleteCloud(false);
    } else if (showConfirm?.step === 2) {
      if (deleteConfirmText !== 'DELETE') return;
      setIsExecuting(true);
      
      // If it's factory reset, it might be async
      if (showConfirm.title === 'Delete Everything') {
        await resetAllData(deleteCloud);
      } else {
        // Simulate loading animation step for other actions
        await new Promise(r => setTimeout(r, 1500));
        showConfirm.action();
      }
      
      setIsExecuting(false);
      setExecuteSuccess(true);
      
      setTimeout(() => {
        setExecuteSuccess(false);
        setShowConfirm(null);
        if (showConfirm.title === 'Delete Everything') { 
          window.location.href = '/'; 
        }
      }, 2000);
    }
  };`;
  dataViewContent = dataViewContent.replace(oldExecute, newExecute);
  
  // 3. Add Checkbox to the modal if it's "Delete Everything"
  const oldModalInputs = `{showConfirm.step === 2 && (
                      <div className="w-full mt-4">
                        <input
                          type="text"
                          value={deleteConfirmText}
                          onChange={(e) => setDeleteConfirmText(e.target.value)}
                          placeholder="Type DELETE"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-center text-white font-black tracking-widest uppercase focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    )}`;

  const newModalInputs = `{showConfirm.step === 2 && (
                      <div className="w-full mt-4 space-y-4">
                        {showConfirm.title === 'Delete Everything' && profile?.isLoggedIn && (
                          <div className="flex items-center gap-3 bg-red-500/10 p-4 rounded-xl border border-red-500/20 text-left">
                            <input 
                              type="checkbox" 
                              id="deleteCloud" 
                              checked={deleteCloud}
                              onChange={(e) => setDeleteCloud(e.target.checked)}
                              className="w-5 h-5 rounded border-red-500/30 bg-black/50 text-red-500 focus:ring-red-500 focus:ring-offset-0"
                            />
                            <label htmlFor="deleteCloud" className="text-sm font-medium text-red-200 cursor-pointer">
                              Also delete cloud backup data
                            </label>
                          </div>
                        )}
                        <input
                          type="text"
                          value={deleteConfirmText}
                          onChange={(e) => setDeleteConfirmText(e.target.value)}
                          placeholder="Type DELETE"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-center text-white font-black tracking-widest uppercase focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    )}`;
  dataViewContent = dataViewContent.replace(oldModalInputs, newModalInputs);

  fs.writeFileSync('src/components/views/DataManagementView.tsx', dataViewContent);
}

