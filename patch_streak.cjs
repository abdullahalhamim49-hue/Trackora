const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const streakTarget = `const completedTargetsCount = targets.filter((t) => t.status === 'completed').length;
  const streakDays = 12;
  const userXp = calculateUserXP(completedTasksCount, completedTargetsCount, studySessions.length, streakDays);`;

const streakReplacement = `const completedTargetsCount = targets.filter((t) => t.status === 'completed').length;
  const streakDays = new Set(studySessions.map(s => s.date)).size;
  const userXp = calculateUserXP(completedTasksCount, completedTargetsCount, studySessions.length, streakDays);`;

content = content.replace(streakTarget, streakReplacement);
fs.writeFileSync('src/context/AppContext.tsx', content);
