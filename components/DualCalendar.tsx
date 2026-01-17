
import React, { useState, useMemo } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Moon, 
  Star, 
  CheckCircle2, 
  CalendarDays as CalendarDaysIcon,
  Zap,
  Clock,
  Target,
  LayoutGrid,
  Calendar as CalendarIcon,
  Trophy,
  Activity,
  ArrowUpRight,
  History,
  Info,
  Circle,
  LayoutDashboard,
  CalendarDays,
  // Fix: Added missing Sparkles import
  Sparkles
} from 'lucide-react';
import { Task, ScheduleType, TaskType } from '../types';

interface DualCalendarProps {
  tasks: Task[];
  language: string;
}

const typeColors: Record<string, string> = {
  'Work': 'bg-indigo-500',
  'Study': 'bg-purple-500',
  'Self-Dev': 'bg-emerald-500',
  'Worship': 'bg-amber-500',
  'Rest': 'bg-slate-400',
  'Family': 'bg-pink-500',
  'Sports': 'bg-orange-500'
};

const categoryColors: Record<TaskType, string> = {
  'Work': 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
  'Study': 'bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300',
  'Family': 'bg-pink-50 dark:bg-pink-900/10 border-pink-200 dark:border-pink-800 text-pink-700 dark:text-pink-300',
  'Self-Dev': 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300',
  'Worship': 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300',
  'Sports': 'bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300',
  'Rest': 'bg-slate-50 dark:bg-slate-900/10 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300',
};

export const DualCalendar: React.FC<DualCalendarProps> = ({ tasks, language }) => {
  const [viewMode, setViewMode] = useState<ScheduleType>('Monthly');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());
  const isRTL = language === 'ar';

  // --- Formatters ---
  const hijriFormatter = useMemo(() => new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma-nu-latn', {
    day: 'numeric', month: 'long', year: 'numeric'
  }), []);

  const gregorianFormatter = useMemo(() => new Intl.DateTimeFormat(language, {
    day: 'numeric', month: 'long', year: 'numeric'
  }), [language]);

  const monthYearFormatter = useMemo(() => new Intl.DateTimeFormat(language, {
    month: 'long', year: 'numeric'
  }), [language]);

  const dayNameFormatter = useMemo(() => new Intl.DateTimeFormat(language, {
    weekday: 'short'
  }), [language]);

  // --- Logic Functions ---
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handleNavigate = (direction: number) => {
    const nextDate = new Date(currentDate);
    if (viewMode === 'Daily') nextDate.setDate(currentDate.getDate() + direction);
    else if (viewMode === 'Weekly') nextDate.setDate(currentDate.getDate() + (direction * 7));
    else if (viewMode === 'Monthly') nextDate.setMonth(currentDate.getMonth() + direction);
    else if (viewMode === 'Yearly') nextDate.setFullYear(currentDate.getFullYear() + direction);
    setCurrentDate(nextDate);
  };

  const getTasksForDate = (date: Date) => 
    tasks.filter(t => t.dueDate && new Date(t.dueDate).toDateString() === date.toDateString());

  // --- Render Views ---

  const renderDailyView = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const dayTasks = getTasksForDate(currentDate);

    return (
      <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl overflow-y-auto custom-scrollbar p-6 md:p-10">
        <div className="space-y-0 relative">
          <div className="absolute right-12 md:right-20 top-0 bottom-0 w-px bg-slate-100 dark:bg-slate-800"></div>
          {hours.map(hour => (
            <div key={hour} className="flex gap-6 md:gap-10 group min-h-[100px]">
              <div className="w-12 md:w-16 text-right pt-2">
                <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest">{hour.toString().padStart(2, '0')}:00</span>
              </div>
              <div className="relative flex-1 py-4">
                <div className="absolute right-[-2.05rem] md:right-[-2.85rem] top-6 w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700 group-hover:bg-primary transition-colors border-4 border-white dark:border-slate-900 z-10"></div>
                <div className="h-full border-r border-dashed border-slate-50 dark:border-slate-800/50 absolute right-[-1.95rem] md:right-[-2.75rem] top-10 bottom-0"></div>
                
                {/* Visual Task Slot */}
                <div className="min-h-[70px] rounded-2xl border border-dashed border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all flex items-center px-6">
                   <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">مساحة زمنية للتركيز</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWeeklyView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    const weekDays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      return d;
    });

    return (
      <div className="flex-1 grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((day, i) => {
          const dayTasks = getTasksForDate(day);
          const isToday = day.toDateString() === new Date().toDateString();
          return (
            <div key={i} className={`bg-white dark:bg-slate-900 rounded-[2.5rem] border p-6 flex flex-col min-h-[400px] transition-all hover:shadow-xl ${isToday ? 'border-primary ring-4 ring-primary/5' : 'border-slate-100 dark:border-slate-800'}`}>
              <div className="text-center border-b border-slate-50 dark:border-slate-800 pb-4 mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{dayNameFormatter.format(day)}</p>
                <h4 className={`text-xl font-black ${isToday ? 'text-primary' : 'text-slate-800 dark:text-white'}`}>{day.getDate()}</h4>
              </div>
              <div className="flex-1 space-y-3">
                {dayTasks.map((t, idx) => (
                  <div key={idx} className={`p-3 rounded-xl border-r-4 text-[10px] font-bold ${categoryColors[t.type] || 'bg-slate-50'}`}>
                    {t.title}
                  </div>
                ))}
                {dayTasks.length === 0 && (
                  <div className="h-full flex items-center justify-center opacity-10">
                    <Target size={40} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderMonthlyView = () => {
    const days = [];
    const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
    const totalDays = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());

    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= totalDays; d++) days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), d));

    const weekLabels = isRTL ? ['أحد', 'اثن', 'ثلا', 'أرب', 'خميس', 'جمع', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        <div className="grid grid-cols-7 border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          {weekLabels.map(wd => (
            <div key={wd} className="py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{wd}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 flex-1">
          {days.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} className="bg-slate-50/10 dark:bg-slate-900/50 border-r border-b border-slate-50 dark:border-slate-800" />;
            
            const dayTasks = getTasksForDate(day);
            const isToday = day.toDateString() === new Date().toDateString();
            const isSelected = day.toDateString() === selectedDay.toDateString();
            const hijriDay = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma', { day: 'numeric' }).format(day);

            return (
              <div 
                key={i} 
                onClick={() => setSelectedDay(day)}
                className={`p-3 md:p-6 border-r border-b border-slate-50 dark:border-slate-800 last:border-r-0 cursor-pointer transition-all hover:bg-primary/5 relative group
                  ${isSelected ? 'bg-primary/5' : ''}
                `}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center text-xs font-black transition-all
                    ${isToday ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-110' : isSelected ? 'bg-slate-900 text-white' : 'text-slate-800 dark:text-slate-300'}
                  `}>
                    {day.getDate()}
                  </span>
                  <span className="text-[10px] font-black text-primary opacity-40 group-hover:opacity-100 transition-opacity">{hijriDay}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {dayTasks.slice(0, 4).map((t, idx) => (
                    <div key={idx} className={`w-1.5 h-1.5 rounded-full ${typeColors[t.type] || 'bg-slate-400'}`}></div>
                  ))}
                  {dayTasks.length > 4 && <span className="text-[8px] font-black text-slate-300">+{dayTasks.length - 4}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderYearlyView = () => {
    const months = Array.from({ length: 12 }, (_, i) => i);
    return (
      <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-2xl overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {months.map(m => {
            const date = new Date(currentDate.getFullYear(), m, 1);
            return (
              <div key={m} className="space-y-4 p-6 bg-slate-50/50 dark:bg-slate-800/50 rounded-[2rem] border border-slate-100 dark:border-slate-700 hover:border-primary/30 transition-all group">
                <div className="flex justify-between items-center px-1">
                   <h4 className="font-black text-slate-800 dark:text-white uppercase tracking-widest text-sm">{monthYearFormatter.format(date).split(' ')[0]}</h4>
                   <div className="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={14} className="text-primary" />
                   </div>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: getDaysInMonth(date.getFullYear(), m) }).map((_, d) => {
                    const taskCount = getTasksForDate(new Date(currentDate.getFullYear(), m, d+1)).length;
                    return (
                      <div 
                        key={d} 
                        className={`aspect-square rounded-sm transition-colors cursor-help ${
                          taskCount > 3 ? 'bg-primary' : taskCount > 1 ? 'bg-primary/50' : taskCount > 0 ? 'bg-primary/20' : 'bg-slate-100 dark:bg-slate-800'
                        }`} 
                        title={`${d+1} ${monthYearFormatter.format(date)} - ${taskCount} مهام`} 
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-10 h-full animate-in fade-in duration-700 pb-32">
      
      {/* Navigation Header */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-10 border border-slate-100 dark:border-slate-800 shadow-xl flex flex-col xl:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-primary text-white rounded-[1.75rem] flex items-center justify-center shadow-2xl shadow-primary/20 transform rotate-3 hover:rotate-0 transition-transform">
             <CalendarDays size={32} />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl md:text-4xl font-black text-slate-800 dark:text-white tracking-tighter">
              {viewMode === 'Daily' ? gregorianFormatter.format(currentDate) : 
               viewMode === 'Yearly' ? currentDate.getFullYear() : 
               monthYearFormatter.format(currentDate)}
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-primary font-black text-xs">
                <Moon size={14} className="fill-current" />
                <span className="uppercase tracking-[0.2em]">{hijriFormatter.format(currentDate)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-[2rem]">
          {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as ScheduleType[]).map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                viewMode === mode 
                ? 'bg-white dark:bg-slate-900 text-primary shadow-xl scale-105' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              {isRTL ? (mode === 'Daily' ? 'يومي' : mode === 'Weekly' ? 'أسبوعي' : mode === 'Monthly' ? 'شهري' : 'سنوي') : mode}
            </button>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-3">
           <button onClick={() => handleNavigate(-1)} className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary hover:scale-110 transition-all">
             {isRTL ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
           </button>
           <button onClick={() => setCurrentDate(new Date())} className="px-6 h-12 rounded-2xl bg-slate-900 dark:bg-primary text-white font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-primary/10">
             {isRTL ? 'اليوم' : 'Today'}
           </button>
           <button onClick={() => handleNavigate(1)} className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary hover:scale-110 transition-all">
             {isRTL ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
           </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col xl:flex-row gap-6 lg:gap-10 flex-1 min-h-[700px]">
        {viewMode === 'Daily' && renderDailyView()}
        {viewMode === 'Weekly' && renderWeeklyView()}
        {viewMode === 'Monthly' && renderMonthlyView()}
        {viewMode === 'Yearly' && renderYearlyView()}
        
        {/* Tactical Inspector Sidebar */}
        <div className="w-full xl:w-[420px] space-y-6 lg:space-y-8 flex flex-col">
          
          {/* AI Scope Intelligence */}
          <div className="bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl group border border-white/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-20 blur-[60px] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="relative z-10 space-y-10">
              <div className="flex justify-between items-center">
                 <div className="p-3.5 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xl group-hover:rotate-6 transition-transform">
                    <Zap size={26} className="text-amber-400 fill-amber-400" />
                 </div>
                 <div className="text-right">
                    <p className="text-[32px] font-black text-primary leading-none">92%</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">كفاءة النطاق الزمني</p>
                 </div>
              </div>
              <div className="space-y-4">
                 <h4 className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-3">
                   {isRTL ? 'تحليل الأفق الزمني' : 'Scope Insights'}
                   <Sparkles size={18} className="text-primary animate-pulse" />
                 </h4>
                 <p className="text-xs font-bold text-slate-400 leading-relaxed border-r-2 border-primary/30 pr-4">
                   بناءً على المهام الحالية، يظهر يومك تركيزاً عالياً في الفترة الصباحية. ننصح بترك مسافات زمنية للتعافي الذهني.
                 </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-2">إجمالي المهام</p>
                    <p className="text-2xl font-black tracking-tight">{getTasksForDate(selectedDay).length}</p>
                 </div>
                 <div className="p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-2">جلسات التركيز</p>
                    <p className="text-2xl font-black tracking-tight">3</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Detailed Inspector List */}
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-10 border border-slate-100 dark:border-slate-800 shadow-xl space-y-10 flex-1 flex flex-col">
             <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-8">
                <h4 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-4">
                   <Target size={24} className="text-primary" />
                   {isRTL ? 'مفتش الأهداف اليومية' : 'Daily Targets'}
                </h4>
                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-primary rounded-xl">
                   <LayoutDashboard size={18} />
                </div>
             </div>

             <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-5">
               {getTasksForDate(selectedDay).length === 0 ? (
                 <div className="py-24 text-center space-y-6 opacity-30">
                    <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto">
                       <History size={40} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em]">لا توجد سجلات لهذا التاريخ</p>
                 </div>
               ) : (
                 getTasksForDate(selectedDay).map((t, idx) => (
                   <div key={idx} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-transparent hover:border-primary/20 transition-all flex items-center justify-between group/item">
                      <div className="flex items-center gap-5">
                         <div className={`w-3 h-3 rounded-full ${t.isCompleted ? 'bg-emerald-500' : 'bg-primary'} ring-4 ring-white dark:ring-slate-900 shadow-sm`}></div>
                         <div className="min-w-0">
                           <span className={`text-sm md:text-base font-black text-slate-800 dark:text-slate-200 block truncate ${t.isCompleted ? 'line-through opacity-50' : ''}`}>{t.title}</span>
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.durationMinutes} دقيقة • {t.type}</span>
                         </div>
                      </div>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${t.isCompleted ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500' : 'bg-white dark:bg-slate-800 text-slate-200 group-hover/item:text-primary'}`}>
                        <CheckCircle2 size={18} />
                      </div>
                   </div>
                 ))
               )}
             </div>

             <div className="pt-8 border-t border-slate-50 dark:border-slate-800">
                <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-[2rem] flex items-center gap-5 border border-primary/10 group cursor-help">
                   <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <Info size={20} className="text-primary" />
                   </div>
                   <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                     {isRTL 
                      ? 'نصيحة تقنية: توزيع المهام المعقدة في ساعات الصباح الأولى يزيد من كفاءة المعالجة الذهنية بنسبة 40%.' 
                      : 'Technical Tip: Allocating complex tasks in the early morning increases mental processing efficiency by 40%.'}
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
