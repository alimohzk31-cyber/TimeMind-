
import React, { useState, useEffect } from 'react';
import { AIPlan, ScheduledEvent, TaskType } from '../types';
import { 
  Clock, 
  Calendar, 
  Star, 
  Target, 
  Zap, 
  Activity, 
  CheckCircle, 
  Mountain, 
  GripVertical, 
  ShieldAlert, 
  Info, 
  Sparkles, 
  Award, 
  Brain,
  Lightbulb,
  TrendingUp,
  Flame,
  // Fix: Added Circle import to resolve missing component error
  Circle
} from 'lucide-react';

interface PlanDisplayProps {
  plan: AIPlan;
  onUpdatePlan?: (updatedEvents: ScheduledEvent[]) => void;
}

const categoryColors: Record<TaskType, string> = {
  'Work': 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
  'Study': 'bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300',
  'Family': 'bg-pink-50 dark:bg-pink-900/10 border-pink-200 dark:border-pink-800 text-pink-700 dark:text-pink-300',
  'Self-Dev': 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300',
  'Worship': 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300',
  'Sports': 'bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300',
  'Rest': 'bg-slate-50 dark:bg-slate-900/10 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300',
};

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onUpdatePlan }) => {
  const [events, setEvents] = useState<ScheduledEvent[]>(plan.events);

  useEffect(() => {
    setEvents(plan.events);
  }, [plan.events]);

  const renderEnergyCurve = () => (
    <div className="bg-white dark:bg-slate-800/50 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 text-amber-500 rounded-xl flex items-center justify-center"><Flame size={20} /></div>
           <div>
             <h4 className="font-black text-slate-800 dark:text-white tracking-tight">منحنى الطاقة المتوقع</h4>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">توقع AI بناءً على توزيع المهام</p>
           </div>
        </div>
        <div className="text-right">
           <div className="text-2xl font-black text-primary">High</div>
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">مستوى الاستثارة الذهنية</p>
        </div>
      </div>
      
      {/* Simple Dynamic SVG Curve */}
      <div className="h-24 md:h-32 w-full relative">
         <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 100" preserveAspectRatio="none">
           <path 
             d="M 0 80 Q 250 10, 500 50 T 1000 20" 
             fill="none" 
             stroke="rgb(var(--primary))" 
             strokeWidth="4" 
             strokeLinecap="round"
             className="drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]"
           />
           <circle cx="500" cy="50" r="6" fill="rgb(var(--primary))" className="animate-pulse" />
         </svg>
         <div className="absolute inset-0 flex justify-between items-end text-[8px] font-black text-slate-300 px-1 pb-1">
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>00:00</span>
         </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 max-w-7xl mx-auto pb-32 space-y-12">
      
      {/* Dynamic Strategic Header */}
      <div className="bg-slate-900 rounded-[3rem] md:rounded-[4rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col xl:flex-row gap-12 items-center xl:items-start justify-between">
          <div className="flex-1 space-y-8 text-center xl:text-right">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
               <Sparkles size={16} className="text-primary" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">{plan.type} SYSTEM PLAN</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
              {plan.scopeMetrics?.dailyGoal || "خطة السيادة الزمنية الكاملة"}
            </h2>
            <div className="flex flex-wrap justify-center xl:justify-start gap-6 pt-4">
               <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
                  <TrendingUp size={18} className="text-emerald-400" />
                  <div className="text-right">
                     <p className="text-[9px] font-black opacity-50 uppercase">كفاءة النظام</p>
                     <p className="text-lg font-black tracking-tight">96%</p>
                  </div>
               </div>
               <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
                  <Zap size={18} className="text-amber-400" />
                  <div className="text-right">
                     <p className="text-[9px] font-black opacity-50 uppercase">ذروة الإنتاجية</p>
                     <p className="text-lg font-black tracking-tight">{plan.scopeMetrics?.energyPeakTime || '10:00 AM'}</p>
                  </div>
               </div>
            </div>
          </div>
          <div className="w-full xl:w-[450px] space-y-6">
             {renderEnergyCurve()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Strategy Column */}
        <div className="lg:col-span-4 space-y-8 sticky top-36">
           <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 border border-slate-100 dark:border-slate-800 shadow-xl space-y-10">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg"><Brain size={26} /></div>
                 <div>
                    <h3 className="text-xl font-black text-slate-800 dark:text-white">الرؤية الاستراتيجية</h3>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">لماذا صُمم الجدول هكذا؟</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border border-transparent hover:border-primary/20 transition-all group">
                    <p className="text-sm md:text-base font-bold text-slate-600 dark:text-slate-300 italic leading-relaxed">
                      "{plan.aiAnalysis}"
                    </p>
                 </div>

                 <div className="space-y-4 pt-4">
                    <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
                       <Lightbulb size={14} /> بروتوكولات التركيز (Deep Focus)
                    </h4>
                    {plan.focusTips.map((tip, i) => (
                      <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-colors group/tip">
                         <div className="w-6 h-6 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center shrink-0 group-hover/tip:scale-110 transition-transform"><CheckCircle size={14} /></div>
                         <p className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-relaxed">{tip}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Right Schedule Column */}
        <div className="lg:col-span-8 space-y-8">
           <div className="flex items-center justify-between px-6">
              <div className="flex items-center gap-3">
                 <Target size={24} className="text-primary" />
                 <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">الخارطة الزمنية التنفيذية</h3>
              </div>
              <div className="hidden sm:flex items-center gap-4">
                 <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><Circle size={8} className="fill-emerald-500 text-emerald-500" /> Flow Session</div>
                 <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><Circle size={8} className="fill-primary text-primary" /> Core Task</div>
              </div>
           </div>

           <div className="space-y-6 relative before:absolute before:right-10 md:before:right-14 before:top-0 before:bottom-0 before:w-px before:bg-slate-100 dark:before:bg-slate-800">
              {events.map((ev, i) => (
                <div key={ev.id || i} className="group flex gap-6 md:gap-10 relative">
                   <div className="w-16 md:w-24 text-[11px] md:text-sm font-black text-slate-400 py-8 flex flex-col items-end shrink-0">
                      <span>{ev.startTime}</span>
                      <span className="text-[9px] opacity-40 mt-1 uppercase">{ev.durationMinutes}m</span>
                   </div>
                   <div className="absolute right-[2.35rem] md:right-[3.35rem] top-9 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-white dark:ring-slate-900 z-10 group-hover:scale-150 transition-transform shadow-sm"></div>
                   
                   <div className={`flex-1 p-8 rounded-[2.5rem] border-r-8 shadow-sm hover:shadow-2xl transition-all duration-500 group-hover:-translate-x-2 ${categoryColors[ev.type as TaskType] || 'bg-white dark:bg-slate-800'}`}>
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white/40 dark:bg-black/20 rounded-xl flex items-center justify-center shadow-inner opacity-0 group-hover:opacity-100 transition-opacity"><GripVertical size={18} className="text-slate-300" /></div>
                            <h4 className="font-black text-slate-800 dark:text-white text-lg md:text-2xl tracking-tight">{ev.title}</h4>
                         </div>
                         {ev.isFocusSession && <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg animate-pulse"><Zap size={16} /></div>}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-6 text-[10px] md:text-[11px] font-black uppercase tracking-widest opacity-60">
                         <span className="flex items-center gap-2"><Clock size={14} className="text-primary" /> {ev.startTime} - {ev.endTime}</span>
                         <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                         <span className="flex items-center gap-2"><Award size={14} className="text-amber-500" /> {ev.priority} Priority</span>
                         <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                         <span className="px-3 py-1 bg-white/30 dark:bg-black/20 rounded-lg">{ev.type}</span>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
