const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

const exportTarget = `const handleExport = (type: string) => {
    if (type === 'json') {
      const dataStr = exportDataJSON();
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const exportFileDefaultName = \`aistudy_backup_\${new Date().toISOString().split('T')[0]}.json\`;
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } else {
      alert(\`Exporting as \${type.toUpperCase()} will be available in production.\`);
    }
  };`;

const exportReplacement = `const { tasks, targets, notes } = useApp();
  
  const handleExport = (type: string) => {
    if (type === 'json') {
      const dataStr = exportDataJSON();
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const exportFileDefaultName = \`aistudy_backup_\${new Date().toISOString().split('T')[0]}.json\`;
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } else if (type === 'csv') {
      const headers = ['Type', 'Title', 'Status', 'Date'];
      const rows = [
        ...tasks.map(t => ['Task', t.title, t.completed ? 'Completed' : 'Pending', t.dueDate]),
        ...targets.map(t => ['Target', t.name, t.status, t.endDate]),
        ...notes.map(n => ['Note', n.title, 'Saved', n.lastModified])
      ];
      const csvContent = [headers.join(','), ...rows.map(r => r.map(c => \`"\${String(c).replace(/"/g, '""')}"\`).join(','))].join('\\n');
      const dataUri = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', \`aistudy_export_\${new Date().toISOString().split('T')[0]}.csv\`);
      linkElement.click();
    } else if (type === 'pdf') {
      window.print();
    }
  };`;

content = content.replace(exportTarget, exportReplacement);

// Fix the optimize database
const optTarget = `onClick={() => alert('Database optimized!')}`;
const optReplacement = `onClick={() => { triggerSync(); alert('Database optimized and synchronized!'); }}`;
content = content.replace(optTarget, optReplacement);

// Fix the useApp destructuring
content = content.replace(
  "exportDataJSON, importDataJSON, triggerSync, resetAllData, profile, resetStatistics, resetPrayerHistory, resetPlannerProgress, deleteAllNotes, deleteAllTargets\n  } = useApp();",
  "exportDataJSON, importDataJSON, triggerSync, resetAllData, profile, resetStatistics, resetPrayerHistory, resetPlannerProgress, deleteAllNotes, deleteAllTargets, tasks, targets, notes\n  } = useApp();"
);

fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
