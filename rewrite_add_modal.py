import os

new_content = """import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X, Calendar, Clock, Search, Check, Tag, Plus, ChevronDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Chapter, Topic, PriorityLevel } from '../../types';

// Separated Input Component to prevent modal re-renders on every keystroke
const MinimalInput = ({ 
  value, 
  onChange, 
  placeholder, 
  icon: Icon,
  autoFocus = false
}: { 
  value: string; 
  onChange: (val: string) => void; 
  placeholder: string;
  icon?: any;
  autoFocus?: boolean;
}) => {
  const [localVal, setLocalVal] = useState(value);
  
  useEffect(() => {
    setLocalVal(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalVal(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="relative flex items-center">
      {Icon && <Icon className="w-4 h-4 text-[#A0A7B4] absolute left-4 pointer-events-none" />}
      <input
        type="text"
        autoFocus={autoFocus}
        value={localVal}
        onChange={handleChange}
        placeholder={placeholder}
        className={`w-full bg-[#171A1F] border border-transparent rounded-[16px] py-3.5 text-sm text-[#F2F2F2] placeholder:text-[#6B7280] focus:outline-none focus:bg-[#1C1F26] focus:border-[#2A2F38] transition-all shadow-sm ${Icon ? 'pl-11 pr-4' : 'px-4'}`}
      />
    </div>
  );
};

interface AddStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  selectedDateStr?: string;
  dateStr?: string;
}

export const AddStudyModal: React.FC<AddStudyModalProps> = ({
  isOpen,
  onClose,
  targetId,
  selectedDateStr,
  dateStr,
}) => {
  const { subjects, addDailyPlanItem, language } = useApp();

  const initialDate = dateStr || selectedDateStr || new Date().toISOString().split('T')[0];

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [taskMode, setTaskMode] = useState<'curriculum' | 'custom'>('custom');
  const [selectedTopic, setSelectedTopic] = useState<{ chapter: Chapter; topic: Topic } | null>(null);
  
  const [customTitle, setCustomTitle] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(45);
  const [taskDateStr, setTaskDateStr] = useState<string>(initialDate);
  const [priority, setPriority] = useState<PriorityLevel>('medium');
  const [itemType, setItemType] = useState<'study' | 'revision'>('study');

  useEffect(() => {
    if (isOpen) {
      setTaskDateStr(dateStr || selectedDateStr || new Date().toISOString().split('T')[0]);
      if (subjects.length > 0 && !selectedSubjectId) {
        setSelectedSubjectId(subjects[0].id);
      }
      // Reset state
      setCustomTitle('');
      setNotes('');
      setSearchQuery('');
      setSelectedTopic(null);
      setTaskMode('custom');
    }
  }, [isOpen, dateStr, selectedDateStr, subjects, selectedSubjectId]);

  const currentSubject = useMemo(() => {
    return subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  }, [subjects, selectedSubjectId]);

  const filteredChapters = useMemo(() => {
    if (!currentSubject || taskMode !== 'curriculum') return [];
    const q = searchQuery.toLowerCase().trim();
    if (!q) return currentSubject.chapters;

    return currentSubject.chapters
      .map((chap) => {
        const filteredTopics = chap.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            (t.titleBn && t.titleBn.toLowerCase().includes(q))
        );
        return { ...chap, topics: filteredTopics };
      })
      .filter((chap) => chap.topics.length > 0);
  }, [currentSubject, searchQuery, taskMode]);

  const handleSave = useCallback(() => {
    if (!currentSubject) return;

    let finalTitle = '';
    let finalTitleBn = '';
    let chapterId = '';
    let topicId = '';

    if (taskMode === 'curriculum') {
      if (!selectedTopic) return;
      finalTitle = selectedTopic.topic.title;
      finalTitleBn = selectedTopic.topic.titleBn || selectedTopic.topic.title;
      chapterId = selectedTopic.chapter.id;
      topicId = selectedTopic.topic.id;
    } else {
      if (!customTitle.trim()) return;
      finalTitle = customTitle.trim();
      finalTitleBn = customTitle.trim();
    }

    addDailyPlanItem(targetId, taskDateStr, {
      subjectId: currentSubject.id,
      chapterId,
      topicId,
      customTitle: finalTitle,
      customTitleBn: finalTitleBn,
      estimatedMinutes: Number(estimatedMinutes) || 45,
      completedMinutes: 0,
      completed: false,
      notes: notes.trim() || undefined,
      status: 'todo',
      itemType,
      priority,
    });
    onClose();
  }, [
    currentSubject, taskMode, selectedTopic, customTitle, addDailyPlanItem,
    targetId, taskDateStr, estimatedMinutes, notes, itemType, priority, onClose,
  ]);

  const isSaveDisabled = taskMode === 'curriculum' ? !selectedTopic : !customTitle.trim();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-[#0F1115]/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-lg bg-[#1C1F26] border border-[#2A2F38] sm:rounded-[24px] rounded-t-[24px] rounded-b-none shadow-2xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#2A2F38]/50">
            <h2 className="text-lg font-semibold text-[#F2F2F2] tracking-tight">New Task</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#171A1F] hover:bg-[#2A2F38] text-[#A0A7B4] hover:text-[#F2F2F2] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-y-auto flex-1 custom-scrollbar p-6 space-y-8">
            
            {/* Subject Selector */}
            <div className="space-y-3">
              <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider">Subject</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((sub) => {
                  const isSelected = sub.id === currentSubject?.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setSelectedSubjectId(sub.id);
                        setSelectedTopic(null);
                      }}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-[#F2F2F2] text-[#0F1115] shadow-sm'
                          : 'bg-[#171A1F] text-[#A0A7B4] hover:text-[#F2F2F2] hover:bg-[#2A2F38]'
                      }`}
                    >
                      {language === 'bn' ? sub.nameBn || sub.name : sub.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Task Type Switcher */}
            <div className="bg-[#171A1F] p-1 rounded-full flex items-center">
              <button
                onClick={() => setTaskMode('custom')}
                className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${
                  taskMode === 'custom' ? 'bg-[#2A2F38] text-[#F2F2F2] shadow-sm' : 'text-[#6B7280] hover:text-[#A0A7B4]'
                }`}
              >
                Custom
              </button>
              <button
                onClick={() => setTaskMode('curriculum')}
                className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${
                  taskMode === 'curriculum' ? 'bg-[#2A2F38] text-[#F2F2F2] shadow-sm' : 'text-[#6B7280] hover:text-[#A0A7B4]'
                }`}
              >
                Curriculum
              </button>
            </div>

            {/* Task Input Section */}
            <div className="space-y-4">
              {taskMode === 'custom' ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider mb-2 block">Task Name</label>
                    <MinimalInput
                      value={customTitle}
                      onChange={setCustomTitle}
                      placeholder="e.g. Complete Assignment 3"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider mb-2 block">Notes (Optional)</label>
                    <MinimalInput
                      value={notes}
                      onChange={setNotes}
                      placeholder="Add reference links or page numbers..."
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <MinimalInput
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search topics..."
                    icon={Search}
                  />
                  
                  <div className="max-h-48 overflow-y-auto space-y-2 custom-scrollbar bg-[#171A1F] rounded-[16px] p-2 border border-[#2A2F38]/50">
                    {filteredChapters.length === 0 ? (
                      <div className="p-6 text-center text-sm text-[#6B7280]">
                        No topics found.
                      </div>
                    ) : (
                      filteredChapters.map((chap) => (
                        <div key={chap.id} className="space-y-1">
                          <div className="px-3 py-1.5 text-[11px] font-semibold text-[#A0A7B4] uppercase tracking-wider">
                            {language === 'bn' ? chap.titleBn || chap.title : chap.title}
                          </div>
                          {chap.topics.map((top) => {
                            const isSelected = selectedTopic?.topic.id === top.id;
                            return (
                              <button
                                key={top.id}
                                onClick={() => setSelectedTopic({ chapter: chap, topic: top })}
                                className={`w-full text-left px-4 py-2.5 rounded-[12px] text-sm transition-all flex items-center justify-between ${
                                  isSelected
                                    ? 'bg-[#2A2F38] text-[#F2F2F2]'
                                    : 'text-[#A0A7B4] hover:bg-[#2A2F38]/50'
                                }`}
                              >
                                <span className="truncate pr-4">
                                  {language === 'bn' ? top.titleBn || top.title : top.title}
                                </span>
                                {isSelected && <Check className="w-4 h-4 text-[#4CAF50] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Config Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider">Date</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#A0A7B4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={taskDateStr}
                    onChange={(e) => setTaskDateStr(e.target.value)}
                    className="w-full bg-[#171A1F] border border-transparent rounded-[16px] pl-11 pr-4 py-3.5 text-sm text-[#F2F2F2] focus:outline-none focus:bg-[#1C1F26] focus:border-[#2A2F38] transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider">Duration (min)</label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#A0A7B4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="number"
                    min={5}
                    value={estimatedMinutes}
                    onChange={(e) => setEstimatedMinutes(Number(e.target.value) || 30)}
                    className="w-full bg-[#171A1F] border border-transparent rounded-[16px] pl-11 pr-4 py-3.5 text-sm text-[#F2F2F2] focus:outline-none focus:bg-[#1C1F26] focus:border-[#2A2F38] transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider">Priority</label>
                <div className="flex bg-[#171A1F] rounded-[16px] p-1">
                  {['high', 'medium', 'low'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p as PriorityLevel)}
                      className={`flex-1 py-2.5 text-xs font-medium rounded-[12px] capitalize transition-all ${
                        priority === p ? 'bg-[#2A2F38] text-[#F2F2F2] shadow-sm' : 'text-[#6B7280] hover:text-[#A0A7B4]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-[#A0A7B4] uppercase tracking-wider">Type</label>
                <div className="flex bg-[#171A1F] rounded-[16px] p-1">
                  {['study', 'revision'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setItemType(t as 'study' | 'revision')}
                      className={`flex-1 py-2.5 text-xs font-medium rounded-[12px] capitalize transition-all ${
                        itemType === t ? 'bg-[#2A2F38] text-[#F2F2F2] shadow-sm' : 'text-[#6B7280] hover:text-[#A0A7B4]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
          </div>

          {/* Footer Action */}
          <div className="p-6 border-t border-[#2A2F38]/50">
            <button
              disabled={isSaveDisabled}
              onClick={handleSave}
              className="w-full py-4 rounded-[16px] bg-[#F2F2F2] text-[#0F1115] font-semibold text-sm transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Task</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
"""

with open('src/components/modals/AddStudyModal.tsx', 'w') as f:
    f.write(new_content)

