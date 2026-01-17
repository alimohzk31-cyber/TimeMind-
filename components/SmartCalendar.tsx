
import React, { useState } from 'react';
import { AIPlan, ScheduleType, ScopeInput } from '../types';
import { PlanDisplay } from './PlanDisplay';
import { 
  Sun, 
  Calendar as CalendarIcon, 
  RefreshCw, 
  Rocket,
  Compass,
  Folders,
  Brain,
  ArrowLeft,
  Sparkles,
  ChevronRight,
  Target,
  LayoutDashboard,
  ShieldCheck,
  Zap,
  Lightbulb
} from 'lucide-react';

interface SmartCalendarProps {
  plan: AIPlan | null;
  isLoading: boolean;
  selectedType: ScheduleType;
  onTypeChange: (type: ScheduleType) => void;
  onGenerate: (type: ScheduleType, input: ScopeInput) => void;
}

export const SmartCalendar: React.FC<SmartCalendarProps> = ({ 
  plan, 
  isLoading, 
  selectedType, 
  onTypeChange,
  onGenerate
}) => {
  const [isPlanningMode, setIsPlanningMode] = useState(false);
  const [scopeInput, setScopeInput] = useState<ScopeInput>({
    notes: '',
    mainGoal: '',
    additionalInfo: ''
  });

  const scopeIcons = [
    { type: 'Daily' as ScheduleType, icon: Sun, label: 'النبض اليومي', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-100 dark:border-amber-800', desc: 'هندسة الـ 24 ساعة القادمة بذكاء' },
    { type: 'Weekly' as ScheduleType, icon: CalendarIcon, label: 'الإيقاع الأسبوعي', color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/10', border: 'border-indigo-100 dark:border-indigo-800', desc: 'توزيع الأحمال الذهنية على مدار الأسبوع' },
    { type: 'Monthly' as ScheduleType, icon: Folders, label: 'البوصلة الشهرية', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-100 dark:border-emerald-800', desc: 'تتبع المشاريع الكبرى والمكاسب الاستراتيجية' },
    { type: 'Yearly' as ScheduleType, icon: Compass, label: 'الرؤية السنوية', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/10', border: 'border-rose-100 dark:border-rose-800', desc: 'بناء خارطة طريق للنمو بعيد المدى' }
  ];

  const handleStartPlanning = (type: ScheduleType) => {
    onTypeChange(type);
    setIsPlanningMode(true);
  };

  const handleSubmitPlanning = () => {
    onGenerate(selectedType, scopeInput);
    setIsPlanningMode(false);
  };

  if (isPlanningMode) {
    const currentScope = scopeIcons.find(s => s.type === selectedType);
    const Icon = currentScope?.icon || Brain;

    return (
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-5xl mx-auto pb-24 px-4 md:px-0">
        <button 
          onClick={() => setIsPlanningMode(false)}
          className="flex items-center gap-3 text-slate-400 hover:text-slate-800 dark:hover:text-white font-black mb-10 transition-all group"
        >
          <div className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center group-hover:border-primary transition-colors">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span>العودة لمنصة الاختيار</span>
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden relative border-t-8" style={{ borderTopColor: `rgb(var(--primary))` }}>
          
          {/* Section: Header */}
          <div className={`${currentScope?.bg} p-10 md:p-16 border-b ${currentScope?.border} relative overflow-hidden`}>
            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12">
               <Icon size={160} />
            </div>
            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
              <div className={`w-24 h-24 md:w-32 md:h-32 bg-white dark:bg-slate-800 rounded-[2rem] flex items-center justify-center shadow-2xl ${currentScope?.color}`}>
                <Icon size={48} md:size={64} />
              </div>
              <div className="text-center md:text-right space-y-2">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm mb-2">
                   <Zap size={14} className="text-primary" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">جلسة تخطيط ذكية</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white tracking-tight">{currentScope?.label}</h2>
                <p className="text-slate-500 dark:text-slate-400 font-bold text-base md:text-xl">{currentScope?.desc}</p>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-16 space-y-12 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
            
            {/* Field: Brain Dump */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 rounded-xl flex items-center justify-center"><Brain size={20} /></div>
                   <label className="text-sm md:text-base font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">تفريغ الأفكار والرؤية الاستراتيجية</label>
                </div>
                <span className="text-[10px] font-black text-slate-400 hidden sm:block">AI سيحلل كل حرف تكتبه</span>
              </div>
              <textarea 
                value={scopeInput.notes}
                onChange={(e) => setScopeInput({...scopeInput, notes: e.target.value})}
                placeholder="صف أهدافك، مخاوفك، وما تريد إنجازه بكلماتك الخاصة... الذكاء الاصطناعي سيهتم بالهيكلة."
                className="w-full h-48 md:h-64 p-8 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] focus:ring-4 focus:ring-primary/10 focus:bg-white dark:focus:bg-slate-800 focus:outline-none transition-all text-sm md:text-lg font-bold resize-none leading-relaxed placeholder:text-slate-300"
              />
            </div>

            {/* Field Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-rose-50 dark:bg-rose-900/30 text-rose-500 rounded-xl flex items-center justify-center"><Target size={20} /></div>
                   <label className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">الهدف النجمي (North Star)</label>
                </div>
                <input 
                  type="text"
                  value={scopeInput.mainGoal}
                  onChange={(e) => setScopeInput({...scopeInput, mainGoal: e.target.value})}
                  placeholder="أهم إنجاز ترغب بالوصول إليه..."
                  className="w-full p-6 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl md:rounded-3xl focus:ring-4 focus:ring-primary/10 focus:bg-white dark:focus:bg-slate-800 focus:outline-none transition-all text-sm md:text-base font-bold"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-sky-50 dark:bg-sky-900/30 text-sky-500 rounded-xl flex items-center justify-center"><Lightbulb size={20} /></div>
                   <label className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">قيود أو تفضيلات زمنية</label>
                </div>
                <input 
                  type="text"
                  value={scopeInput.additionalInfo}
                  onChange={(e) => setScopeInput({...scopeInput, additionalInfo: e.target.value})}
                  placeholder="مثال: لا أريد مهاماً صعبة في المساء"
                  className="w-full p-6 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl md:rounded-3xl focus:ring-4 focus:ring-primary/10 focus:bg-white dark:focus:bg-slate-800 focus:outline-none transition-all text-sm md:text-base font-bold"
                />
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-10 flex flex-col items-center gap-8">
              <button 
                onClick={handleSubmitPlanning}
                className="w-full py-8 md:py-10 bg-slate-900 dark:bg-primary text-white font-black rounded-[2rem] md:rounded-[3rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all text-xl md:text-3xl flex items-center justify-center gap-6 group/btn relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                <Sparkles size={28} md:size={36} className="animate-pulse" />
                <span>صياغة الاستراتيجية الزمانية</span>
              </button>
              
              <div className="flex items-center gap-6 opacity-60 grayscale">
                 <div className="flex items-center gap-2"><ShieldCheck size={16} /> <span className="text-[10px] font-black uppercase tracking-widest">Secure AI Execution</span></div>
                 <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                 <div className="flex items-center gap-2"><Brain size={16} /> <span className="text-[10px] font-black uppercase tracking-widest">Neural Planning Engine</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 md:space-y-20 animate-in fade-in duration-1000 pb-32">
      
      {/* Intro Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-3 px-6 py-2 bg-primary/10 text-primary rounded-full border border-primary/20 mb-4 animate-bounce">
           <Zap size={16} />
           <span className="text-xs font-black uppercase tracking-[0.3em]">AI Time Mastery</span>
        </div>
        <h2 className="text-3xl md:text-6xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">اختر أفقك الزمني 🪐</h2>
        <p className="text-slate-500 dark:text-slate-400 font-bold text-sm md:text-xl leading-relaxed">
          نحن لا نخطط لمجرد ملء الساعات، بل لتوجيه طاقتك نحو أهدافك الحقيقية. 
          اختر النطاق الذي تريد هندسته اليوم.
        </p>
      </div>

      {/* Scope Navigation Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {scopeIcons.map((scope) => {
          const Icon = scope.icon;
          const isActive = selectedType === scope.type;
          return (
            <button
              key={scope.type}
              onClick={() => handleStartPlanning(scope.type)}
              className={`p-10 rounded-[2.5rem] md:rounded-[3.5rem] border transition-all duration-700 text-right group relative overflow-hidden flex flex-col justify-between min-h-[220px] md:min-h-[300px] ${
                isActive 
                ? `${scope.bg} ${scope.border} ring-4 ring-primary/10 shadow-2xl scale-[1.02]` 
                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-primary/20 hover:shadow-2xl'
              }`}
            >
              <div className={`absolute -right-12 -bottom-12 opacity-5 group-hover:scale-150 transition-transform duration-1000 ${scope.color}`}>
                <Icon size={200} />
              </div>
              
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2.25rem] flex items-center justify-center mb-8 transition-all duration-300 shadow-xl group-hover:rotate-6 ${
                isActive 
                ? 'bg-white dark:bg-slate-800 shadow-primary/20' 
                : 'bg-slate-50 dark:bg-slate-800/50 group-hover:bg-white dark:group-hover:bg-slate-800 group-hover:text-primary'
              }`}>
                <Icon size={32} md:size={40} className={scope.color} />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl md:text-3xl font-black text-slate-800 dark:text-white leading-none">{scope.label}</h3>
                <p className="text-[10px] md:text-xs text-slate-400 font-bold leading-relaxed">{scope.desc}</p>
              </div>

              <div className="mt-8 flex items-center gap-3 text-[11px] font-black text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                 <span>بدء الصياغة</span>
                 <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Display Area */}
      <div className="relative min-h-[400px] md:min-h-[600px] mt-20">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 md:py-40 space-y-12 bg-white dark:bg-slate-900 rounded-[4rem] border border-slate-100 dark:border-slate-800 shadow-sm mx-4">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 border-8 border-primary/5 border-t-primary rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <Brain size={32} md:size={48} className="text-primary animate-pulse" />
              </div>
            </div>
            <div className="text-center space-y-4 px-8">
              <h3 className="font-black text-2xl md:text-4xl text-slate-800 dark:text-white">جاري هندسة الإيقاع الزمني...</h3>
              <p className="text-slate-400 font-bold text-sm md:text-xl uppercase tracking-[0.2em]">تحويل الرؤية إلى خطوات ملموسة بنظام Life OS</p>
              <div className="flex gap-2 justify-center mt-6">
                 {[0,1,2].map(i => <div key={i} className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: `${i*0.2}s` }}></div>)}
              </div>
            </div>
          </div>
        ) : plan ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <PlanDisplay plan={plan} />
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[4rem] p-16 md:p-32 text-center space-y-12 relative overflow-hidden group shadow-sm mx-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            <div className="relative z-10 space-y-12">
              <div className="w-24 h-24 md:w-48 md:h-48 bg-slate-900 dark:bg-primary text-white rounded-[2.5rem] md:rounded-[4rem] flex items-center justify-center mx-auto shadow-2xl transform group-hover:rotate-6 transition-all duration-700">
                <Target size={64} md:size={100} className="fill-current" />
              </div>
              
              <div className="space-y-6">
                <h3 className="text-3xl md:text-6xl font-black text-slate-800 dark:text-white tracking-tighter">هندسة المستقبل تبدأ الآن</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed text-sm md:text-2xl font-bold">
                  اختر نطاقاً زمنياً أعلاه لنقوم ببناء استراتيجية مخصصة تعتمد على أولوياتك، طاقتك، وأهدافك الكبرى.
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center justify-center gap-6 md:gap-12 opacity-40">
                <div className="flex items-center gap-3 text-[10px] md:text-sm font-black text-slate-400 uppercase tracking-widest">
                   <ShieldCheck size={20} className="text-emerald-500" /> 
                   <span>نظام أمان متقدم</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] md:text-sm font-black text-slate-400 uppercase tracking-widest">
                   <Brain size={20} className="text-indigo-500" /> 
                   <span>محرك تخطيط عصبي</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] md:text-sm font-black text-slate-400 uppercase tracking-widest">
                   <Zap size={20} className="text-amber-500" /> 
                   <span>تحليل فوري فائق</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
