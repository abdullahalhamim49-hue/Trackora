import os

content = """import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check, Clock, FileText, Link2, Target, CalendarDays, Flame,
  CheckCircle2, Plus, Play, ChevronRight,
  BookOpen, Sun, Sunset, Moon, Sunrise, X, ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HomeView: React.FC = () => {
  const {
    targets,
    activeTargetId,
    toggleDailyPlanItem,
    setActiveTab,
    subjects,
    exams,
    prayers,
    notes,
    studySessions,
    setActiveSubjectId,
  } = useApp();

  const [activeNoteModal, setActiveNoteModal] = useState<string | null>(null);
  const [activeResourceModal, setActiveResourceModal] = useState<{ title: string; links: string[] } | null>(null);

  const activeTarget = targets.find((t) => t.id === activeTargetId) || targets[0];
  
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  
  const todayPlan = activeTarget?.dailyPlans[todayStr] || { items: [], type: 'study' };
  
  const totalCount = todayPlan.items.length;
  const completedCount = todayPlan.items.filter((i) => i.completed).length;
  const remainingCount = totalCount - completedCount;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Upcoming Exam calculation
  const upcomingExam = exams[0] || {
    id: 'ex-default',
    title: 'HSC Final Board Exam',
    date: '2026-08-12',
    subjectId: 'sub-phy',
  };

  const examDateObj = new Date(upcomingExam.date);
  const diffTime = Math.max(0, examDateObj.getTime() - today.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Prayer Progress
  const completedPrayers = prayers.filter((p) => p.completed).length;

  // Group task items into Morning, Afternoon, Evening, Night
  const getSlotForItem = (index: number, itemTime?: string) => {
    if (itemTime) {
      const hour = parseInt(itemTime.split(':')[0], 10);
      if (hour >= 5 && hour < 12) return 'Morning';
      if (hour >= 12 && hour < 17) return 'Afternoon';
      if (hour >= 17 && hour < 21) return 'Evening';
      return 'Night';
    }
    const slots = ['Morning', 'Afternoon', 'Evening', 'Night'];
    return slots[index % slots.length];
  };

  const tasksWithSlots = todayPlan.items.map((item, idx) => ({
    ...item,
    slot: getSlotForItem(idx, item.time),
  }));

  const groupedTasks = {
    Morning: tasksWithSlots.filter((t) => t.slot === 'Morning'),
    Afternoon: tasksWithSlots.filter((t) => t.slot === 'Afternoon'),
    Evening: tasksWithSlots.filter((t) => t.slot === 'Evening'),
    Night: tasksWithSlots.filter((t) => t.slot === 'Night'),
  };

  // Find active topic for "Continue Studying"
  const activeSubject = subjects[0];
  const activeTopic = activeSubject?.chapters[0]?.topics.find((t) => t.status === 'in_progress') || activeSubject?.chapters[0]?.topics[0];

  return (
    <div className="w-full max-w-[640px] mx-auto px-4 sm:px-6 pb-32 pt-2 font-sans selection:bg-[#22C55E]/30 selection:text-[#22C55E]">
      
      {/* 2. TODAY'S OVERVIEW HERO CARD */}
      <section className="mb-6">
        <div className="bg-[#171A1F] border border-[#2A313B] rounded-[24px] p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-7 h-7 rounded-[8px] bg-[#1C2128] border border-[#2A313B] flex items-center justify-center shrink-0">
              <Target className="w-3.5 h-3.5 text-[#A1A1AA]" />
            </div>
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Today's Target
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-[28px] font-semibold tracking-tight text-[#FFFFFF] leading-snug mb-1">
              {activeTarget?.name || 'HSC Mastery Plan'}
            </h1>
            <p className="text-[14px] text-[#A1A1AA] font-medium">
              You have {remainingCount} task{remainingCount !== 1 ? 's' : ''} left today.
            </p>
          </div>

          <div>
            <div className="flex items-end justify-between mb-3">
              <div className="flex items-baseline gap-1">
                <span className="text-[40px] font-semibold tracking-tighter text-[#FFFFFF] leading-none">
                  {progressPercent}
                </span>
                <span className="text-[20px] font-semibold text-[#6B7280]">%</span>
              </div>
              <div className="flex items-center gap-4 text-[13px] font-medium text-[#A1A1AA]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  <span>{completedCount} Done</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280]" />
                  <span>{remainingCount} Left</span>
                </div>
              </div>
            </div>

            <div className="w-full h-[4px] bg-[#1C2128] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#22C55E]"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. UPCOMING EXAM CARD & 6. CONTINUE STUDYING */}
      <section className="flex flex-col gap-3 mb-8">
        
        {/* Upcoming Exam */}
        <div className="bg-[#171A1F] border border-[#2A313B] rounded-[20px] p-5 flex items-center justify-between">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-11 h-11 rounded-[12px] bg-[#1C2128] border border-[#2A313B] flex items-center justify-center shrink-0">
              <CalendarDays className="w-4 h-4 text-[#A1A1AA]" />
            </div>
            <div className="min-w-0 pr-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-1">
                Upcoming Exam
              </div>
              <h3 className="text-[15px] font-semibold text-[#FFFFFF] tracking-tight truncate">
                {upcomingExam.title}
              </h3>
            </div>
          </div>
          <div className="shrink-0 flex flex-col items-end">
            <span className="text-[22px] font-semibold text-[#FFFFFF] tracking-tight leading-none mb-1">{diffDays}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">Days Left</span>
          </div>
        </div>

        {/* Continue Studying */}
        {activeTopic && (
          <div 
            onClick={() => { setActiveSubjectId(activeSubject.id); setActiveTab('planner'); }}
            className="bg-[#171A1F] border border-[#2A313B] rounded-[20px] p-5 flex items-center justify-between cursor-pointer group active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 rounded-[12px] bg-[#1C2128] border border-[#2A313B] flex items-center justify-center shrink-0 group-hover:bg-[#22C55E]/10 group-hover:border-[#22C55E]/30 transition-colors">
                <Play className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#22C55E] fill-current ml-0.5 transition-colors" />
              </div>
              <div className="min-w-0 pr-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1">
                  Continue Learning
                </div>
                <h3 className="text-[15px] font-semibold text-[#FFFFFF] tracking-tight truncate">
                  {activeTopic.title}
                </h3>
              </div>
            </div>
            <div className="shrink-0">
              <ChevronRight className="w-5 h-5 text-[#6B7280] group-hover:text-[#FFFFFF] transition-colors" />
            </div>
          </div>
        )}
      </section>

      {/* 4. QUICK STATUS (4 Cards) */}
      <section className="mb-10">
        <div className="grid grid-cols-4 gap-3">
          
          {[
            { label: 'Progress', value: `${progressPercent}%` },
            { label: 'Prayers', value: `${completedPrayers}/5` },
            { label: 'Streak', value: '12d' },
            { label: 'Tasks', value: remainingCount.toString() },
          ].map((stat, i) => (
            <div key={i} className="bg-[#171A1F] border border-[#2A313B] rounded-[16px] p-4 flex flex-col items-center justify-center text-center">
              <span className="text-[18px] font-semibold tracking-tight text-[#FFFFFF] mb-1.5">{stat.value}</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] line-clamp-1">{stat.label}</span>
            </div>
          ))}

        </div>
      </section>

      {/* 5. TODAY'S STUDY TASKS */}
      <section className="mb-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[20px] font-semibold text-[#FFFFFF] tracking-tight">Today's Schedule</h2>
          <button
            onClick={() => setActiveTab('planner')}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#FFFFFF] bg-[#1C2128] border border-[#2A313B] px-3.5 py-1.5 rounded-[10px] hover:bg-[#2A313B] transition-colors active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {/* TASK LIST (Grouped) */}
        <div className="space-y-10">
          {totalCount === 0 ? (
            <div className="py-16 border border-dashed border-[#2A313B] rounded-[24px] flex flex-col items-center justify-center text-center px-6">
              <CheckCircle2 className="w-8 h-8 text-[#6B7280] mb-4 stroke-[1.5]" />
              <h3 className="text-[15px] font-medium text-[#FFFFFF] mb-1">Schedule is clear</h3>
              <p className="text-[13px] text-[#A1A1AA]">
                Take a break or add a new task.
              </p>
            </div>
          ) : (
            Object.entries(groupedTasks).map(([slotName, tasks]) => {
              if (tasks.length === 0) return null;
              
              const SlotIcon = slotName === 'Morning' ? Sunrise 
                           : slotName === 'Afternoon' ? Sun 
                           : slotName === 'Evening' ? Sunset 
                           : Moon;

              return (
                <div key={slotName} className="space-y-4">
                  <div className="flex items-center gap-2 mb-4 px-1">
                    <SlotIcon className="w-4 h-4 text-[#A1A1AA]" />
                    <h3 className="text-[13px] font-semibold text-[#A1A1AA] uppercase tracking-wider">{slotName}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {tasks.map((item) => {
                        const sub = subjects.find((s) => s.id === item.subjectId);
                        const relatedNotes = notes.filter((n) => item.subjectId && n.subjectId === item.subjectId);

                        return (
                          <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`group flex items-start gap-4 p-5 rounded-[20px] transition-colors border ${
                              item.completed
                                ? 'bg-[#171A1F]/50 border-[#2A313B]/50'
                                : 'bg-[#171A1F] border-[#2A313B] hover:border-[#374151]'
                            }`}
                          >
                            {/* Checkbox */}
                            <button 
                              onClick={() => activeTarget && toggleDailyPlanItem(activeTarget.id, todayStr, item.id)}
                              className={`mt-1 w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors active:scale-90 ${
                                item.completed
                                  ? 'bg-[#22C55E]/10 border-[#22C55E]'
                                  : 'bg-transparent border-[#6B7280]'
                              }`}
                            >
                              <AnimatePresence>
                                {item.completed && (
                                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                    <Check className="w-3.5 h-3.5 text-[#22C55E] stroke-[3]" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </button>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h4 className={`text-[16px] font-medium mb-1.5 leading-snug ${
                                item.completed ? 'text-[#6B7280] line-through decoration-[#6B7280]/40' : 'text-[#FFFFFF]'
                              }`}>
                                {item.customTitle || 'Study Topic Review'}
                              </h4>
                              
                              <div className="flex flex-col gap-3 mt-3">
                                <div className="flex items-center gap-x-4 gap-y-2 text-[12px] font-medium text-[#A1A1AA] flex-wrap">
                                  {sub && (
                                    <span className={`flex items-center gap-1.5 ${item.completed ? 'text-[#6B7280]' : 'text-[#A1A1AA]'}`}>
                                      <BookOpen className="w-3.5 h-3.5" />
                                      <span>{sub.name}</span>
                                    </span>
                                  )}

                                  {item.estimatedMinutes && (
                                    <span className="flex items-center gap-1.5">
                                      <Clock className="w-3.5 h-3.5" />
                                      <span>{item.estimatedMinutes}m</span>
                                    </span>
                                  )}

                                  {item.priority === 'high' && !item.completed && (
                                    <span className="flex items-center gap-1.5 text-[#F59E0B]">
                                      <Flame className="w-3.5 h-3.5" />
                                      <span>High Priority</span>
                                    </span>
                                  )}
                                </div>
                                
                                {(!item.completed && (relatedNotes.length > 0 || true)) && (
                                  <div className="flex items-center gap-2">
                                     {relatedNotes.length > 0 && (
                                        <button
                                          onClick={() => setActiveNoteModal(relatedNotes[0].id)}
                                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#1C2128] hover:bg-[#2A313B] text-[#A1A1AA] hover:text-[#FFFFFF] transition-colors text-[12px] font-medium"
                                        >
                                          <FileText className="w-3.5 h-3.5" />
                                          <span>Notes</span>
                                        </button>
                                     )}
                                     <button
                                        onClick={() => setActiveResourceModal({
                                          title: item.customTitle || 'Task Resources',
                                          links: ['Syllabus Guidelines']
                                        })}
                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#1C2128] hover:bg-[#2A313B] text-[#A1A1AA] hover:text-[#FFFFFF] transition-colors text-[12px] font-medium"
                                      >
                                        <Link2 className="w-3.5 h-3.5" />
                                        <span>Resources</span>
                                      </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* NOTE MODAL */}
      <AnimatePresence>
        {activeNoteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0F1115]/80 backdrop-blur-md"
              onClick={() => setActiveNoteModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#171A1F] border border-[#2A313B] rounded-[24px] w-full max-w-[500px] p-6 sm:p-8 relative z-10 max-h-[85vh] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#A1A1AA] uppercase tracking-wider">
                  <FileText className="w-4 h-4 text-[#A1A1AA]" />
                  <span>Study Note</span>
                </div>
                <button
                  onClick={() => setActiveNoteModal(null)}
                  className="text-[#6B7280] hover:text-[#FFFFFF] p-1.5 rounded-full bg-[#1C2128] border border-[#2A313B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              {(() => {
                const note = notes.find((n) => n.id === activeNoteModal);
                if (!note) return null;
                return (
                  <div className="overflow-y-auto custom-scrollbar pr-2 min-h-0">
                    <h3 className="text-[20px] font-semibold text-[#FFFFFF] mb-4 tracking-tight leading-snug">{note.title}</h3>
                    <div className="text-[15px] text-[#A1A1AA] leading-relaxed whitespace-pre-wrap font-sans">
                      {note.content}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RESOURCE MODAL */}
      <AnimatePresence>
        {activeResourceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0F1115]/80 backdrop-blur-md"
              onClick={() => setActiveResourceModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#171A1F] border border-[#2A313B] rounded-[24px] w-full max-w-[400px] p-6 sm:p-8 relative z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#A1A1AA] uppercase tracking-wider">
                  <Link2 className="w-4 h-4 text-[#A1A1AA]" />
                  <span>Resources</span>
                </div>
                <button
                  onClick={() => setActiveResourceModal(null)}
                  className="text-[#6B7280] hover:text-[#FFFFFF] p-1.5 rounded-full bg-[#1C2128] border border-[#2A313B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <h3 className="text-[18px] font-semibold text-[#FFFFFF] mb-5 tracking-tight leading-snug">
                {activeResourceModal.title}
              </h3>
              
              <div className="space-y-3">
                {activeResourceModal.links.map((link, idx) => (
                  <button key={idx} className="w-full flex items-center justify-between p-4 bg-[#1C2128] hover:bg-[#2A313B] border border-[#2A313B] rounded-[16px] transition-colors group text-left active:scale-[0.98]">
                    <span className="text-[14px] font-medium text-[#FFFFFF] truncate pr-4">{link}</span>
                    <ExternalLink className="w-4 h-4 text-[#6B7280] group-hover:text-[#FFFFFF] shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
"""

with open('src/components/views/HomeView.tsx', 'w') as f:
    f.write(content)
