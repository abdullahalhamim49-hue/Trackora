const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

content = content.replace(
  "onClick={() => alert('Cache cleared!')}",
  "onClick={() => window.location.reload()}"
);

fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
