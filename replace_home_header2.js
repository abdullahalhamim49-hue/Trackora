import fs from 'fs';
const content = fs.readFileSync('src/components/views/HomeView.tsx', 'utf8');

const newHeader = `
      {/* 1. PREMIUM HEADER */}
      <header className="px-4 pt-4 pb-2 bg-[var(--bg-main)]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsAuthModalOpen(true)} className="w-12 h-12 rounded-full border border-[var(--border-strong)] overflow-hidden bg-[var(--bg-surface-elevated)] flex items-center justify-center transition hover:scale-105 active:scale-95 shadow-sm relative group">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-bold text-[var(--text-main)] text-lg">{profile.name ? profile.name.charAt(0).toUpperCase() : 'A'}</span>
                )}
                <div className="absolute inset-0 border border-white/10 rounded-full pointer-events-none group-hover:border-white/20 transition-colors" />
              </button>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase mb-1 flex items-center gap-1.5 whitespace-nowrap">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </span>
                <h1 className="text-2xl font-bold text-[var(--text-main)] tracking-tight">
                  {language === 'bn' ? 'স্বাগতম, ' : 'Welcome, '}{profile.name || 'Student'}
                </h1>
              </div>
            </div>
            <button
              onClick={() => setIsNotificationsOpen(true)}
              className="w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[var(--border-strong)] text-[var(--text-main)] flex items-center justify-center transition active:scale-95 shadow-sm relative"
            >
              <Bell className="w-5 h-5 text-[var(--text-main)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 absolute top-2.5 right-2.5 border-2 border-[var(--bg-surface)]" />
            </button>
          </div>
        </div>
      </header>

      {/* STICKY SEARCH BAR */}
      <div className="sticky top-0 z-40 -mx-4 px-4 bg-[var(--bg-main)]/90 border-b border-[var(--border-subtle)] py-3 mb-6 shadow-sm">
        <div className="flex items-center gap-3 w-full">
          <div className="relative group flex-1">
            <div className="relative flex items-center">
              <div className="absolute left-3.5 flex items-center justify-center rounded-full bg-[var(--bg-surface-elevated)] group-focus-within:bg-[var(--text-main)] transition-colors duration-300 w-8 h-8">
                <Search className="w-4 h-4 text-[var(--text-muted)] group-focus-within:text-[var(--bg-main)] transition-colors duration-300" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, flashcards, tasks..."
                className="w-full text-sm font-medium rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition shadow-sm pl-14 pr-14 py-3"
              />
            </div>
          </div>
        </div>
      </div>
`;

const startRegex = /\{\/\* 1\. PREMIUM HEADER \*\/\}/;
const endRegex = /\{\/\* 2\. TODAY'S STUDY - UNIQUE IDENTITY \*\/\}/;

const startIndex = content.search(startRegex);
const endIndex = content.search(endRegex);

if (startIndex !== -1 && endIndex !== -1) {
  let newContent = content.substring(0, startIndex) + newHeader + "      " + content.substring(endIndex);
  // Also remove isScrolled state and useEffect
  newContent = newContent.replace(/const \[isScrolled, setIsScrolled\] = useState\(false\);\n/, '');
  newContent = newContent.replace(/useEffect\(\(\) => \{\n\s*const handleScroll = \(\) => setIsScrolled\(window\.scrollY > 20\);\n\s*window\.addEventListener\('scroll', handleScroll, \{ passive: true \}\);\n\s*return \(\) => window\.removeEventListener\('scroll', handleScroll\);\n\s*\}, \[\]\);\n/, '');
  fs.writeFileSync('src/components/views/HomeView.tsx', newContent);
  console.log('replaced successfully');
} else {
  console.log('regex mismatch');
}
