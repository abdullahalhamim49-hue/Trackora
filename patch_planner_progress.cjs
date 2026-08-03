const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const targetResetPlanner = `const resetPlannerProgress = () => {
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setStudySessions([]); // also clear today's progress percentages if they rely on sessions
    triggerSync();
  };`;

const newResetPlanner = `const resetPlannerProgress = () => {
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
    setTargets(prev => prev.map(t => {
      const newPlans = { ...t.dailyPlans };
      Object.keys(newPlans).forEach(date => {
        newPlans[date].items = newPlans[date].items.map(item => ({ ...item, completed: false }));
        newPlans[date].isDayCompleted = false;
      });
      return { ...t, dailyPlans: newPlans };
    }));
    setStudySessions([]); // clear today's progress percentages
    triggerSync();
  };`;
content = content.replace(targetResetPlanner, newResetPlanner);
fs.writeFileSync('src/context/AppContext.tsx', content);
