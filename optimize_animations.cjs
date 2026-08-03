const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? 
      walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;
    
    // Replace complex spring configurations with a simple tween
    content = content.replace(/type\s*:\s*['"]spring['"]\s*,\s*stiffness\s*:\s*\d+\s*,\s*damping\s*:\s*\d+/g, "duration: 0.2, ease: 'easeOut'");
    content = content.replace(/type\s*:\s*['"]spring['"]\s*,\s*damping\s*:\s*\d+\s*,\s*stiffness\s*:\s*\d+/g, "duration: 0.2, ease: 'easeOut'");
    content = content.replace(/type\s*:\s*['"]spring['"]/g, "duration: 0.2, ease: 'easeOut'");
    
    // Reduce duration to 0.2s max if explicitly set higher, for snappiness
    content = content.replace(/duration\s*:\s*0\.[3-9]/g, "duration: 0.2");
    content = content.replace(/duration\s*:\s*[1-9]\d*/g, "duration: 0.2");
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log('Optimized:', filePath);
    }
  }
});
