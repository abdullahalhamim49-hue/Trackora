const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const targetStats = `const resetStatistics = () => {
    setStudySessions([]);
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => ({ ...t, completedTopics: [], completedDays: 0 })));
    triggerSync();
  };`;

const newStats = `const resetStatistics = () => {
    setStudySessions([]);
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => ({ ...t, status: t.status === 'completed' ? 'active' : t.status })));
    triggerSync();
  };`;
content = content.replace(targetStats, newStats);

const targetPrayer = `const resetPrayerHistory = () => {
    setPrayerHistory({});
    triggerSync();
  };`;
const newPrayer = `const resetPrayerHistory = () => {
    setPrayerHistory({});
    triggerSync();
  };`;
content = content.replace(targetPrayer, newPrayer);

const targetPlanner = `const resetPlannerProgress = () => {
    setTasks(initialTasks);
    triggerSync();
  };`;
const newPlanner = `const resetPlannerProgress = () => {
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    triggerSync();
  };`;
content = content.replace(targetPlanner, newPlanner);

const targetTargets = `const deleteAllTargets = () => {
    setTargets([]);
    triggerSync();
  };`;
const newTargets = `const deleteAllTargets = () => {
    setTargets([]);
    triggerSync();
  };`;
content = content.replace(targetTargets, newTargets);

fs.writeFileSync('src/context/AppContext.tsx', content);
