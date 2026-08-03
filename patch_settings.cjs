const fs = require('fs');
let content = fs.readFileSync('src/components/views/SettingsView.tsx', 'utf8');

// Add import for DataManagementView
if (!content.includes('DataManagementView')) {
  content = content.replace(
    "import { useApp } from '../../context/AppContext';",
    "import { useApp } from '../../context/AppContext';\nimport { DataManagementView } from './DataManagementView';"
  );
}

// Add state for showDataCenter
if (!content.includes('showDataCenter')) {
  content = content.replace(
    "const [infoModal, setInfoModal] = useState<{ title: string; content: string } | null>(null);",
    "const [infoModal, setInfoModal] = useState<{ title: string; content: string } | null>(null);\n  const [showDataCenter, setShowDataCenter] = useState(false);"
  );
}

// Replace Data Management section
const dataManagementStart = `{/* Data Management */}`;
const dataManagementEnd = `</section>`;

// Need to find exactly the Data Management section
const sectionRegex = /\{\/\* Data Management \*\/\}[\s\S]*?<\/section>/;

const newSection = `{/* Data Center Entry */}
        <section className="p-6 rounded-[24px] bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm relative overflow-hidden group cursor-pointer" onClick={() => setShowDataCenter(true)}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <Database className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-[var(--text-main)]">Data Center</h3>
                <p className="text-[13px] font-medium text-[var(--text-muted)] mt-0.5">Manage, Backup & Restore</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[var(--bg-surface)] flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
              <span className="text-[var(--text-muted)] group-hover:text-emerald-400">→</span>
            </div>
          </div>
        </section>`;

content = content.replace(sectionRegex, newSection);

// Add AnimatePresence rendering of DataManagementView at the end before final div
content = content.replace(
  "{/* Info Modal */}",
  `<AnimatePresence>
        {showDataCenter && <DataManagementView onClose={() => setShowDataCenter(false)} />}
      </AnimatePresence>\n\n      {/* Info Modal */}`
);

fs.writeFileSync('src/components/views/SettingsView.tsx', content);
