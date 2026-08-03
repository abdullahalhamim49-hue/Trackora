const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const targetStats = `const resetStatistics = () => {
    setStudySessions([]);
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => ({ ...t, completedTopics: [], completedDays: 0 })));
    setProfile(prev => ({
      ...prev,
      xp: 0,
      level: 1,
      rank: 'Novice',
      streakDays: 0,
      studyTimeToday: 0
    }));
    triggerSync();
  };`;

const newStats = `const resetStatistics = () => {
    setStudySessions([]);
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => ({ ...t, completedTopics: [], completedDays: 0 })));
    triggerSync();
  };`;

content = content.replace(targetStats, newStats);

const targetPrayer = `const resetPrayerHistory = () => {
    setPrayers(initialPrayerTimes);
    triggerSync();
  };`;

const newPrayer = `const resetPrayerHistory = () => {
    setPrayerHistory({});
    triggerSync();
  };`;

content = content.replace(targetPrayer, newPrayer);

fs.writeFileSync('src/context/AppContext.tsx', content);
