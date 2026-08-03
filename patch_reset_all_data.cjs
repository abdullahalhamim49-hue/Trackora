const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

const oldResetAll = `const resetAllData = () => {
    setProfile(initialProfile);
    setSubjects(initialSubjects);
    setNotes(initialNotes);
    setTasks(initialTasks);
    setFlashcards(initialFlashcards);
    setPrayers(initialPrayerTimes);
    setTargets(buildInitialSampleTargets(initialSubjects));
    localStorage.clear();
    triggerSync();
  };`;

const newResetAll = `const resetAllData = () => {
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

content = content.replace(oldResetAll, newResetAll);
fs.writeFileSync('src/context/AppContext.tsx', content);
