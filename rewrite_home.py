import os

with open('src/components/views/HomeView.tsx', 'r') as f:
    content = f.read()

# Add Notes, Resources, Priority to the card
new_task_layout = """
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        {sub && (
                          <span className="px-2 py-0.5 rounded-md bg-[#1C2026] border border-[#2B313A] text-[#9CA3AF] text-[10px] font-semibold uppercase tracking-wider">
                            {sub.name}
                          </span>
                        )}
                        {item.priority === 'high' && (
                          <span className="px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-semibold uppercase tracking-wider">
                            High Priority
                          </span>
                        )}
                      </div>
                      
                      <h4 className={`text-base font-medium transition-colors duration-200 pr-2 ${
                        item.completed ? 'text-[#6B7280] line-through' : 'text-[#FFFFFF]'
                      }`}>
                        {item.customTitle || 'Study Task'}
                      </h4>
                      
                      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-[#6B7280] font-medium">
                        {item.estimatedMinutes && (
                          <div className="flex items-center gap-1.5">
                             <Clock className="w-3.5 h-3.5" />
                             <span>{item.estimatedMinutes} min</span>
                          </div>
                        )}
                        {/* Placeholder for Notes & Resources per the Master Design System */}
                        <div className="flex items-center gap-1.5">
                           <FileText className="w-3.5 h-3.5" />
                           <span>Notes</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <Link2 className="w-3.5 h-3.5" />
                           <span>Resources</span>
                        </div>
                      </div>
                    </div>
"""

# Replace the inner div of the task item
import re
pattern = re.compile(r'<div className="flex-1 min-w-0">.*?</div>', re.DOTALL)
content = pattern.sub(new_task_layout.strip(), content)

# Add imports for FileText and Link2
content = content.replace("Check, Search, Bell, Clock", "Check, Search, Bell, Clock, FileText, Link2")

with open('src/components/views/HomeView.tsx', 'w') as f:
    f.write(content)

