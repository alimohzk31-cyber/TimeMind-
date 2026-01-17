
import React, { useState, useRef } from 'react';
import { Task, TaskType, Priority } from '../types';
import { Plus, Clock, Info, CheckCircle2, Trash2, ListPlus } from 'lucide-react';

interface TaskFormProps {
  onAddTask: (task: Omit<Task, 'id' | 'isCompleted'>) => void;
}

interface PendingTask {
  tempId: string;
  title: string;
  type: TaskType;
  priority: Priority;
  durationMinutes: number;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<TaskType>('Work');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [duration, setDuration] = useState(60);
  const [pendingTasks, setPendingTasks] = useState<PendingTask[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddToList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask: PendingTask = { 
      tempId: Math.random().toString(36).substr(2, 9), 
      title: title.trim(), 
      type, 
      priority, 
      durationMinutes: duration 
    };
    setPendingTasks([...pendingTasks, newTask]);
    setTitle('');
    inputRef.current?.focus();
  };

  const handleCommitAll = () => {
    if (pendingTasks.length === 0 && title.trim()) {
      onAddTask({ title: title.trim(), type, priority, durationMinutes: duration });
      setTitle('');
    } else {
      pendingTasks.forEach(t => onAddTask({ title: t.title, type: t.type, priority: t.priority, durationMinutes: t.durationMinutes }));
      setPendingTasks([]);
    }
  };

  const types: { value: TaskType; label: string; icon: string }[] = [
    { value: 'Work', label: 'عمل', icon: '💼' },
    { value: 'Study', label: 'دراسة', icon: '📚' },
    { value: 'Self-Dev', label: 'تطوير', icon: '🚀' },
    { value: 'Worship', label: 'عبادة', icon: '🕌' },
    { value: 'Rest', label: 'راحة', icon: '🛌' }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-6 md:space-y-8 relative overflow-hidden group">
      <div className="absolute top-0 inset-x-0 h-1.5 bg-primary/20 group-hover:bg-primary transition-colors"></div>
      
      <div className="flex items-center justify-between">
        <h3 className="text-lg md:text-xl font-black text-slate-800 dark:text-white flex items-center gap-3">
          <div className="p-2 md:p-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-primary rounded-xl md:rounded-2xl"><Plus size={20} /></div>
          بناء القائمة
        </h3>
      </div>

      <div className="space-y-5 md:space-y-6">
        <div className="flex gap-2 md:gap-3">
          <input
            ref={inputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddToList(e)}
            className="flex-1 px-4 md:px-6 py-3 md:py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white dark:focus:bg-slate-700 focus:outline-none transition-all text-sm md:text-base font-bold text-slate-900 dark:text-slate-50 placeholder:text-slate-400"
            placeholder="ماذا تريد أن تنجز؟"
            style={{ minHeight: '3rem' }}
          />
          <button 
            onClick={handleAddToList} 
            disabled={!title.trim()} 
            className="bg-primary text-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-lg hover:scale-105 disabled:opacity-30 transition-all flex items-center justify-center shrink-0"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <div className="space-y-1.5 md:space-y-2">
            <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">النوع</span>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value as TaskType)} 
              className="w-full px-3 md:px-5 py-3 md:py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl md:rounded-2xl text-[11px] md:text-xs font-bold text-slate-800 dark:text-slate-200 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/10"
            >
              {types.map(t => <option key={t.value} value={t.value}>{t.icon} {t.label}</option>)}
            </select>
          </div>
          <div className="space-y-1.5 md:space-y-2">
            <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">المدة (د)</span>
            <input 
              type="number" 
              value={duration} 
              onChange={(e) => setDuration(parseInt(e.target.value) || 0)} 
              className="w-full px-3 md:px-5 py-3 md:py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl md:rounded-2xl text-[11px] md:text-xs font-black text-slate-800 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/10" 
              min="1" 
            />
          </div>
        </div>

        {pendingTasks.length > 0 && (
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
            {pendingTasks.map((t) => (
              <div key={t.tempId} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl group/item animate-in fade-in slide-in-from-top-1 border border-transparent hover:border-primary/10">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  <span className="text-[11px] md:text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{t.title}</span>
                </div>
                <button onClick={() => setPendingTasks(pendingTasks.filter(x => x.tempId !== t.tempId))} className="text-slate-300 hover:text-rose-500 transition-colors p-1 ml-2"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        )}

        <button 
          onClick={handleCommitAll}
          disabled={pendingTasks.length === 0 && !title.trim()}
          className="w-full py-4 md:py-5 bg-slate-900 dark:bg-primary text-white font-black rounded-xl md:rounded-[1.75rem] shadow-xl hover:bg-primary dark:hover:opacity-90 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-20"
        >
          {pendingTasks.length > 0 ? <ListPlus size={18} md:size={20} /> : <CheckCircle2 size={18} md:size={20} />}
          <span className="text-sm md:text-base">{pendingTasks.length > 0 ? `تأكيد إضافة ${pendingTasks.length} مهام` : 'تثبيت المهمة'}</span>
        </button>
      </div>
    </div>
  );
};

export default TaskForm;
