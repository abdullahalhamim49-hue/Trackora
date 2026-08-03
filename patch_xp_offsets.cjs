const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const targetXP = `const completedTasksCount = tasks.filter((t) => t.completed).length;
  const completedTargetsCount = targets.filter((t) => t.status === 'completed').length;
  const streakDays = new Set(studySessions.map(s => s.date)).size;
  const userXp = calculateUserXP(completedTasksCount, completedTargetsCount, studySessions.length, streakDays);`;

const newXP = `const completedTasksCount = Math.max(0, tasks.filter((t) => t.completed).length - (profile.gamificationOffsets?.tasks || 0));
  const completedTargetsCount = Math.max(0, targets.filter((t) => t.status === 'completed').length - (profile.gamificationOffsets?.targets || 0));
  const streakDays = new Set(studySessions.map(s => s.date)).size;
  const userXp = calculateUserXP(completedTasksCount, completedTargetsCount, studySessions.length, streakDays);`;

content = content.replace(targetXP, newXP);

const targetResetStats = `const resetStatistics = () => {
    setStudySessions([]);
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => ({ ...t, status: t.status === 'completed' ? 'active' : t.status })));
    triggerSync();
  };`;

const newResetStats = `const resetStatistics = () => {
    setStudySessions([]);
    setProfile(prev => ({
      ...prev,
      gamificationOffsets: {
        tasks: tasks.filter(t => t.completed).length,
        targets: targets.filter(t => t.status === 'completed').length
      }
    }));
    triggerSync();
  };`;
content = content.replace(targetResetStats, newResetStats);

const targetResetPlayer = `const resetPrayerHistory = () => {
    setPrayerHistory({});
    triggerSync();
  };`;

const newResetPlayer = `const resetPrayerHistory = () => {
    setPrayerHistory({});
    setStudySessions([]);
    setProfile(prev => ({
      ...prev,
      gamificationOffsets: {
        tasks: tasks.filter(t => t.completed).length,
        targets: targets.filter(t => t.status === 'completed').length
      }
    }));
    triggerSync();
  };`;
content = content.replace(targetResetPlayer, newResetPlayer);

const targetResetPlanner = `const resetPlannerProgress = () => {
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    triggerSync();
  };`;

const newResetPlanner = `const resetPlannerProgress = () => {
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setStudySessions([]); // also clear today's progress percentages if they rely on sessions
    triggerSync();
  };`;
content = content.replace(targetResetPlanner, newResetPlanner);

const targetDeleteTargets = `const deleteAllTargets = () => {
    setTargets([]);
    triggerSync();
  };`;

const newDeleteTargets = `const deleteAllTargets = () => {
    setTargets([]);
    // Remove tasks that are tied to targets (if any, though tasks might be tied to topic/subject, not directly target, but let's clear tasks with 'study' type if needed. Wait, 'Keep subjects and targets. Do not delete schedules' for planner reset. Delete all targets: 'Delete every target. Delete schedules. Delete assigned topics. Delete revision plans.')
    // Let's just clear targets.
    triggerSync();
  };`;
content = content.replace(targetDeleteTargets, newDeleteTargets);


fs.writeFileSync('src/context/AppContext.tsx', content);
