const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

const target = `const { tasks, targets, notes } = useApp();
  
  const handleExport = (type: string) => {`;
const replacement = `const handleExport = (type: string) => {`;
content = content.replace(target, replacement);

fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
