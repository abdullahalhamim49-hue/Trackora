import re

with open('src/components/views/PlannerView.tsx', 'r') as f:
    content = f.read()

# Replace the strip selection logic
old_strip = """                    <button
                      key={dStr}
                      onClick={() => setSelectedDateStr(dStr)}
                      className={`relative flex flex-col items-center justify-center min-w-[56px] h-[72px] rounded-[20px] transition-all duration-200 cursor-pointer shrink-0 ${
                        isSelected
                          ? 'bg-[#22C55E] text-black'
                          : 'bg-transparent text-white hover:bg-[#1A1A1A]'
                      }`}
                    >
                      <span className={`text-[12px] font-medium mb-1 ${isSelected ? 'text-[#064E3B]' : 'text-[#A1A1AA]'}`}>
                        {shortWk}
                      </span>
                      <span className={`text-lg font-semibold ${isSelected ? 'text-black' : 'text-white'}`}>
                        {d}
                      </span>
                    </button>"""

new_strip = """                    <button
                      key={dStr}
                      onClick={() => setSelectedDateStr(dStr)}
                      className={`relative flex flex-col items-center justify-center min-w-[56px] h-[72px] rounded-[12px] transition-all duration-200 cursor-pointer shrink-0 ${
                        isSelected
                          ? 'bg-[#18281a] text-[#4CAF50]'
                          : 'bg-transparent hover:bg-[#1A1A1A]'
                      }`}
                    >
                      <span className={`text-[12px] font-medium mb-1 ${isSelected ? 'text-[#4CAF50]' : 'text-[#A1A1AA]'}`}>
                        {shortWk}
                      </span>
                      <span className={`text-[17px] font-semibold ${isSelected ? 'text-[#4CAF50]' : 'text-white'}`}>
                        {d}
                      </span>
                    </button>"""

content = content.replace(old_strip, new_strip)

# Update focus and usage cards spacing and rounding
old_cards = """            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A1A1A] p-5 rounded-[24px] shadow-sm border border-transparent">
                <span className="text-[#A1A1AA] text-[13px] font-medium mb-1 block">Focus</span>
                <span className="text-white text-2xl font-semibold">0m</span>
              </div>
              <div className="bg-[#1A1A1A] p-5 rounded-[24px] shadow-sm border border-transparent">
                <span className="text-[#A1A1AA] text-[13px] font-medium mb-1 block">Usage</span>
                <span className="text-white text-2xl font-semibold">{activeTarget.dailyStudyHours}h 00m</span>
              </div>
            </div>"""

new_cards = """            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1A1A1A] p-4 rounded-[16px] shadow-sm">
                <span className="text-[#A1A1AA] text-[12px] font-medium mb-2 block">Focus</span>
                <span className="text-white text-[19px] font-semibold tracking-tight">0m</span>
              </div>
              <div className="bg-[#1A1A1A] p-4 rounded-[16px] shadow-sm">
                <span className="text-[#A1A1AA] text-[12px] font-medium mb-2 block">Usage</span>
                <span className="text-white text-[19px] font-semibold tracking-tight">{activeTarget.dailyStudyHours}h 43m</span>
              </div>
            </div>"""

content = content.replace(old_cards, new_cards)

# Update empty state
old_empty = """              {dayItems.length === 0 ? (
                <div className="py-24 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-6">
                    <Calendar className="w-7 h-7 text-white stroke-[1.5]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">No schedules on this day</h3>
                  <button
                    onClick={() => setIsAddStudyOpen(true)}
                    className="mt-6 px-6 py-3 rounded-full bg-[#1A1A1A] border border-[#27272A] text-white text-sm font-medium hover:bg-[#27272A] transition"
                  >
                    Add Schedule
                  </button>
                </div>
              ) : ("""

new_empty = """              {dayItems.length === 0 ? (
                <div className="py-[120px] flex flex-col items-center justify-center text-center">
                  <button onClick={() => setIsAddStudyOpen(true)} className="w-[52px] h-[52px] rounded-full bg-[#1A1A1A] flex items-center justify-center mb-6 hover:bg-[#27272A] transition cursor-pointer">
                    <Calendar className="w-6 h-6 text-white stroke-[1.5]" />
                  </button>
                  <h3 className="text-[17px] font-semibold text-white tracking-tight">No schedules on this day</h3>
                </div>
              ) : ("""

content = content.replace(old_empty, new_empty)

# Update task items layout to match the reference image exactly
old_task = """                        className="group relative bg-[#1A1A1A] rounded-[24px] p-4 flex items-center gap-4 transition-all"
                      >
                        {/* Completion Checkbox (Strict ref match) */}
                        <button
                          onClick={() => activeTarget && toggleDailyPlanItem(activeTarget.id, selectedDateStr, item.id)}
                          className="shrink-0 outline-none"
                        >
                          <div className={`w-[42px] h-[42px] rounded-full flex items-center justify-center transition-all ${
                            item.completed
                              ? 'bg-[#22C55E]'
                              : 'bg-transparent border-[1.5px] border-[#27272A]'
                          }`}>
                            <AnimatePresence>
                              {item.completed && (
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                  <Check className="w-6 h-6 text-black stroke-[2.5]" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </button>
                        {/* Task Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: sub?.color || '#3b82f6' }} />
                            <span className="text-[10px] font-bold tracking-widest text-[#A1A1AA] uppercase">
                              {sub ? sub.name : 'GENERAL'}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-1.5 mb-1 text-[#A1A1AA] text-[12px] font-medium">
                            <Clock className="w-3.5 h-3.5 stroke-[2]" />
                            <span>{item.estimatedMinutes || 60}M</span>
                          </div>
                          <h4 className={`text-lg font-semibold truncate transition-colors ${
                            item.completed ? 'text-[#A1A1AA] line-through' : 'text-white'
                          }`}>
                            {item.customTitle || 'Study Topic'}
                          </h4>
                        </div>
                        {/* Right Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => setActiveTab('notes')}
                            className="w-11 h-11 rounded-full bg-transparent border border-[#27272A] flex items-center justify-center text-white hover:bg-[#27272A] transition"
                          >
                            <FileText className="w-5 h-5 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={() => setIsAddStudyOpen(true)}
                            className="w-11 h-11 rounded-full bg-[#22C55E] flex items-center justify-center text-black hover:bg-[#16a34a] transition shadow-[0_4px_12px_rgba(34,197,94,0.3)]"
                          >
                            <Plus className="w-6 h-6 stroke-[2]" />
                          </button>
                        </div>"""

new_task = """                        className="group relative bg-[#1A1A1A] rounded-[24px] p-4 flex items-center justify-between transition-all"
                      >
                        {/* Left Side: Checkbox & Info */}
                        <div className="flex items-center gap-4">
                          {/* Completion Checkbox */}
                          <button
                            onClick={() => activeTarget && toggleDailyPlanItem(activeTarget.id, selectedDateStr, item.id)}
                            className="shrink-0 outline-none cursor-pointer"
                          >
                            <div className={`w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all ${
                              item.completed
                                ? 'bg-[#22C55E]'
                                : 'bg-transparent border-[2px] border-[#27272A]'
                            }`}>
                              <AnimatePresence>
                                {item.completed && (
                                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                    <Check className="w-6 h-6 text-black stroke-[2.5]" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </button>
                          
                          {/* Task Info */}
                          <div className="flex flex-col justify-center gap-1.5">
                            <div className="flex items-center gap-2 bg-[#141416] px-2.5 py-1 rounded-md self-start">
                              <div className="w-[6px] h-[6px] rounded-full" style={{ backgroundColor: sub?.color || '#3b82f6' }} />
                              <span className="text-[10px] font-bold tracking-widest text-[#A1A1AA] uppercase">
                                {sub ? sub.name : 'GENERAL'}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-1 text-[#A1A1AA] text-[11px] font-medium ml-1">
                              <Clock className="w-[12px] h-[12px] stroke-[2]" />
                              <span>{item.estimatedMinutes || 60}M</span>
                            </div>
                            
                            <h4 className={`text-[17px] font-semibold truncate transition-colors ml-1 mt-0.5 ${
                              item.completed ? 'text-[#A1A1AA] line-through' : 'text-white'
                            }`}>
                              {item.customTitle || 'Study Topic'}
                            </h4>
                          </div>
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={() => setActiveTab('notes')}
                            className="w-[42px] h-[42px] rounded-full bg-transparent border border-[#27272A] flex items-center justify-center text-white hover:bg-[#27272A] transition"
                          >
                            <FileText className="w-5 h-5 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={() => setIsAddStudyOpen(true)}
                            className="w-[42px] h-[42px] rounded-full bg-[#22C55E] flex items-center justify-center text-black hover:bg-[#16a34a] transition"
                          >
                            <Plus className="w-6 h-6 stroke-[2]" />
                          </button>
                        </div>"""

content = content.replace(old_task, new_task)

# Fix header spacing and button styling
old_header = """              <button 
                onClick={() => setViewMode('calendar')}
                className="flex items-baseline gap-2"
              >
                <h1 className="text-3xl font-bold text-white tracking-tight">{dayMonthName}</h1>
                <h2 className="text-3xl font-bold tracking-tight text-[#A1A1AA]">{dayYearNum}</h2>
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedDateStr(todayStr)}
                  className="px-5 py-2.5 rounded-full bg-[#1A1A1A] border border-[#27272A] hover:bg-[#27272A] text-white text-sm font-medium transition"
                >
                  Today
                </button>
                <button
                  className="px-5 py-2.5 rounded-full bg-[#1A1A1A] border border-[#27272A] hover:bg-[#27272A] text-white text-sm font-medium transition flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 stroke-[1.5]" /> Help
                </button>
              </div>"""

new_header = """              <button 
                onClick={() => setViewMode('calendar')}
                className="flex items-baseline gap-1.5"
              >
                <h1 className="text-2xl font-bold text-white tracking-tight">{dayMonthName}</h1>
                <h2 className="text-2xl font-bold tracking-tight text-[#A1A1AA]">{dayYearNum}</h2>
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedDateStr(todayStr)}
                  className="px-4 py-2 rounded-full bg-[#1A1A1A] hover:bg-[#27272A] text-white text-[13px] font-medium transition"
                >
                  Today
                </button>
                <button
                  className="px-4 py-2 rounded-full bg-[#1A1A1A] hover:bg-[#27272A] text-white text-[13px] font-medium transition flex items-center gap-1.5"
                >
                  <MessageSquare className="w-[14px] h-[14px] stroke-[1.5]" /> Help
                </button>
              </div>"""

content = content.replace(old_header, new_header)

with open('src/components/views/PlannerView.tsx', 'w') as f:
    f.write(content)

print("Updated PlannerView day UI.")
