const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

// Update useApp destructuring
content = content.replace(
  "exportDataJSON, importDataJSON, triggerSync, resetAllData, profile",
  "exportDataJSON, importDataJSON, triggerSync, resetAllData, profile, resetStatistics, resetPrayerHistory, resetPlannerProgress, deleteAllNotes, deleteAllTargets"
);

// Update buttons with real actions
content = content.replace(
  "onClick={() => requestAction(btn.label, \`Are you sure you want to \${btn.label.toLowerCase()}?\`, () => {}, true)}",
  "onClick={() => { const actions: Record<string, () => void> = { 'Reset Statistics': resetStatistics, 'Reset Prayer History': resetPrayerHistory, 'Reset Planner Progress': resetPlannerProgress, 'Delete All Notes': deleteAllNotes, 'Delete All Targets': deleteAllTargets }; requestAction(btn.label, \`Are you sure you want to \${btn.label.toLowerCase()}?\`, actions[btn.label] || (() => {}), true); }}"
);

fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
