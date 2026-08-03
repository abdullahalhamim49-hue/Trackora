import re

with open('src/components/Navigation.tsx', 'r') as f:
    content = f.read()

old_nav = """  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md z-50">
      <nav className="flex justify-around items-center h-[72px] bg-[#0A0B0E] border border-[#1C1F26] rounded-[24px] px-2 shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center flex-1 h-full cursor-pointer"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-y-2 inset-x-2 bg-[#1C1F26] rounded-[18px] border border-[#2A2F38]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <div className={`relative z-10 flex flex-col items-center justify-center transition-colors ${
                isActive ? 'text-[#22C55E]' : 'text-[#A1A1AA] hover:text-white'
              }`}>
                <Icon className={`mb-1 ${isActive ? 'w-[22px] h-[22px] stroke-[2]' : 'w-[22px] h-[22px] stroke-[1.5]'}`} />
                <span className={`text-[10px] font-semibold tracking-wide ${isActive ? 'text-[#22C55E]' : 'text-[#A1A1AA]'}`}>
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );"""

new_nav = """  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f0f11] border-t border-[#1A1A1A]">
      <nav className="flex justify-around items-center h-[80px] pb-4 pt-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 transition-colors ${
                isActive ? 'text-[#22C55E]' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Icon className={`mb-1 ${isActive ? 'w-[24px] h-[24px] stroke-[2]' : 'w-[24px] h-[24px] stroke-[1.5]'}`} />
              <span className={`text-[11px] font-medium tracking-wide ${isActive ? 'text-[#22C55E]' : 'text-[#A1A1AA]'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );"""
content = content.replace(old_nav, new_nav)

with open('src/components/Navigation.tsx', 'w') as f:
    f.write(content)

