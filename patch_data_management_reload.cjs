const fs = require('fs');
let content = fs.readFileSync('src/components/views/DataManagementView.tsx', 'utf8');

content = content.replace(
  "setShowConfirm(null);\n      }, 2000);",
  "setShowConfirm(null);\n        if (showConfirm.title === 'Delete Everything') { window.location.reload(); }\n      }, 2000);"
);

fs.writeFileSync('src/components/views/DataManagementView.tsx', content);
