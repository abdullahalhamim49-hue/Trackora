const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const interfaceTarget = "resetAllData: () => void;";
const interfaceReplacement = `resetAllData: () => void;
  resetStatistics: () => void;
  resetPrayerHistory: () => void;
  resetPlannerProgress: () => void;
  deleteAllNotes: () => void;
  deleteAllTargets: () => void;`;

content = content.replace(interfaceTarget, interfaceReplacement);

const methodsTarget = "const resetAllData = () => {";
const methodsReplacement = `const resetStatistics = () => {
    // We just clear sessions for stats
    setStudySessions([]);
    triggerSync();
  };

  const resetPrayerHistory = () => {
    setPrayers(initialPrayerTimes);
    triggerSync();
  };

  const resetPlannerProgress = () => {
    setTasks(initialTasks);
    triggerSync();
  };

  const deleteAllNotes = () => {
    setNotes([]);
    triggerSync();
  };

  const deleteAllTargets = () => {
    setTargets([]);
    triggerSync();
  };

  const resetAllData = () => {`;

content = content.replace(methodsTarget, methodsReplacement);

const returnTarget = "resetAllData,";
const returnReplacement = `resetAllData,
        resetStatistics,
        resetPrayerHistory,
        resetPlannerProgress,
        deleteAllNotes,
        deleteAllTargets,`;

content = content.replace(returnTarget, returnReplacement);

fs.writeFileSync('src/context/AppContext.tsx', content);
