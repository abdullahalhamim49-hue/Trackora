const fs = require('fs');
const path = require('path');

let appTsx = fs.readFileSync('./src/App.tsx', 'utf-8');

// Replace standard imports with React.lazy
appTsx = appTsx.replace("import { HomeView } from './components/views/HomeView';", "const HomeView = React.lazy(() => import('./components/views/HomeView').then(m => ({ default: m.HomeView })));");
appTsx = appTsx.replace("import { PlannerView } from './components/views/PlannerView';", "const PlannerView = React.lazy(() => import('./components/views/PlannerView').then(m => ({ default: m.PlannerView })));");
appTsx = appTsx.replace("import { WorkspaceView } from './components/views/WorkspaceView';", "const WorkspaceView = React.lazy(() => import('./components/views/WorkspaceView').then(m => ({ default: m.WorkspaceView })));");
appTsx = appTsx.replace("import { InsightsView } from './components/views/InsightsView';", "const InsightsView = React.lazy(() => import('./components/views/InsightsView').then(m => ({ default: m.InsightsView })));");
appTsx = appTsx.replace("import { SettingsView } from './components/views/SettingsView';", "const SettingsView = React.lazy(() => import('./components/views/SettingsView').then(m => ({ default: m.SettingsView })));");

// Add Suspense around the AnimatePresence
appTsx = appTsx.replace(
  "<AnimatePresence mode=\"wait\">",
  "<React.Suspense fallback={<div className=\"w-full h-screen flex items-center justify-center\"><div className=\"animate-pulse w-8 h-8 rounded-full bg-emerald-500/20\" /></div>}>\n          <AnimatePresence mode=\"wait\">"
);

appTsx = appTsx.replace(
  "</AnimatePresence>",
  "</AnimatePresence>\n        </React.Suspense>"
);

fs.writeFileSync('./src/App.tsx', appTsx, 'utf-8');
console.log('App.tsx updated for lazy loading');
