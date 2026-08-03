const fs = require('fs');
const file = 'src/components/performance/DateDetailsSheet.tsx';
let content = fs.readFileSync(file, 'utf8');

// There is some syntax error in DateDetailsSheet.tsx. It complains about CheckCircle2
// Let's replace the whole section just to be safe.
content = content.replace(/\{item\.completed \? <CheckCircle2 className="w-5 h-5" \/> : <Circle className="w-5 h-5" \/>\}/g, "{item.completed ? (<CheckCircle2 className='w-5 h-5' />) : (<Circle className='w-5 h-5' />)}");

fs.writeFileSync(file, content);
