const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const oldResetStats = `const resetStatistics = () => {
    // We just clear sessions for stats
    setStudySessions([]);
    triggerSync();
  };`;

const newResetStats = `const resetStatistics = () => {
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

content = content.replace(oldResetStats, newResetStats);
fs.writeFileSync('src/context/AppContext.tsx', content);
