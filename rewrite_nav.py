import os

content = """import React from 'react';
import { Home, Calendar, Target, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();
  
  const navItems = [
    { id: 'focus', label: 'Home', icon: Home },
    { id: 'planner', label: 'Planner', icon: Calendar },
    { id: 'groups', label: 'Target', icon: Target },
    { id: 'blocks', label: 'Dashboard', icon: LayoutDashboard },
  ] as const;
  
  return (
    <div className="fixed bottom-8 inset-x-0 z-50 flex justify-center pointer-events-none">
      <nav className="flex items-center gap-1 px-1.5 py-1.5 bg-[#171A1F]/70 backdrop-blur-2xl border border-[#2A313B]/80 rounded-[32px] shadow-[0_8px_40px_rgb(0,0,0,0.3)] pointer-events-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center w-[68px] h-[52px] rounded-[24px] transition-all duration-300 relative group"
            >
              <div className={`absolute inset-0 rounded-[24px] transition-colors duration-300 ${isActive ? 'bg-[#FFFFFF]/[0.08]' : 'bg-transparent group-hover:bg-[#FFFFFF]/[0.04]'}`} />
              <Icon 
                className={`w-[22px] h-[22px] mb-1 transition-all duration-300 relative z-10 ${
                  isActive ? 'text-[#FFFFFF] stroke-[2.2]' : 'text-[#6B7280] stroke-[1.5]'
                }`} 
              />
              <span className={`text-[10px] font-medium transition-all duration-300 relative z-10 ${
                isActive ? 'text-[#FFFFFF] opacity-100' : 'text-[#6B7280] opacity-80'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
"""

with open('src/components/Navigation.tsx', 'w') as f:
    f.write(content)
