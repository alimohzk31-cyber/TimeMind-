
import React, { useState, useRef, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TaskForm from './components/TaskForm';
import WelcomeScreen from './components/WelcomeScreen';
import InspirationBoard from './components/InspirationBoard';
import { PlanDisplay } from './components/PlanDisplay';
import { SmartCalendar } from './components/SmartCalendar';
import { DualCalendar } from './components/DualCalendar';
import Analytics from './components/Analytics';
import { Task, UserPreferences, AIPlan, ScheduleType, ScopeInput, MultipleAIPlans, Language, ThemeConfig, ThemeBase, ThemeMode, TaskEntity, UserEntity } from './types';
import { generateSmartPlan } from './services/geminiService';
import { dbService } from './services/db';
import { 
  Sparkles, 
  ListTodo, 
  Rocket, 
  Target, 
  Calendar, 
  Activity, 
  CheckCircle2,
  History,
  Brain,
  Globe,
  Palette,
  Check,
  Settings,
  Zap,
  X,
  Database,
  ArrowRight,
  TrendingUp,
  Clock,
  Circle,
  CalendarDays,
  CircleCheck,
  Menu
} from 'lucide-react';

const translations: Partial<Record<Language, any>> = {
  ar: {
    title: 'TimeMind AI',
    dashboard: 'الرئيسية',
    calendar: 'الجدولة الذكية',
    dualCalendar: 'التقويم المزدوج',
    tasks: 'الأهداف',
    activeTasks: 'المهام الحالية',
    analytics: 'التحليلات',
    settings: 'الإعدادات',
    pendingTasks: 'مهامك النشطة',
    achievements: 'إنجازات اليوم',
    workTime: 'وقت التركيز',
    systemEfficiency: 'حالة النظام',
    previousGoals: 'سجل الإنجاز',
    startJourney: 'خطط ليومك بذكاء',
    aiAnalyzing: 'جاري هيكلة الزمن...',
    generatePlan: 'توليد الخطة الذكية',
    theme: 'سمة التطبيق',
    language: 'اللغة المختارة',
    light: 'وضع نهاري',
    dark: 'وضع ليلي',
    dbSync: 'تزامن SQL نشط',
    noTasks: 'قائمتك خالية، ابدأ بإضافة مهامك.',
    welcomeBack: 'مرحباً بك مجدداً،',
    userName: 'علي الخزعلي',
  },
  en: {
    title: 'TimeMind AI',
    dashboard: 'Main',
    calendar: 'Schedule',
    dualCalendar: 'Dual Calendar',
    tasks: 'Goals',
    activeTasks: 'Active Tasks',
    analytics: 'Stats',
    settings: 'Setup',
    pendingTasks: 'Active Tasks',
    achievements: 'Achievements',
    workTime: 'Focus Time',
    systemEfficiency: 'System Health',
    previousGoals: 'History',
    startJourney: 'Smart Daily Planning',
    aiAnalyzing: 'Analyzing Time...',
    generatePlan: 'Generate AI Plan',
    theme: 'App Theme',
    language: 'App Language',
    light: 'Light Mode',
    dark: 'Dark Mode',
    dbSync: 'SQL Sync Active',
    noTasks: 'No tasks found.',
    welcomeBack: 'Welcome Back,',
    userName: 'Guest User',
  }
};

const themeColors: Record<ThemeBase, string> = {
  classic: '79, 70, 229',
  gold: '217, 119, 6',
  red: '225, 29, 72',
  pink: '219, 39, 119',
  charcoal: '51, 65, 85'
};

const App: React.FC = () => {
  const [user, setUser] = useState<UserEntity | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<ThemeConfig>({ base: 'classic', mode: 'light' });
  
  const [showSplash, setShowSplash] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<AIPlan | null>(null);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    const initData = async () => {
      const u = await dbService.getUser();
      const tPending = await dbService.getTasks('main_user', 'pending');
      const tCompleted = await dbService.getTasks('main_user', 'completed');
      
      setUser(u);
      setLang(u.language);
      setTheme({ base: u.theme_base, mode: u.theme_mode });
      
      setTasks(tPending.map(ent => ({
        id: ent.id,
        title: ent.title,
        type: ent.type,
        priority: ent.priority,
        durationMinutes: ent.duration_minutes,
        isCompleted: false,
        dueDate: ent.due_date
      })));
      
      setCompletedTasks(tCompleted.map(ent => ({
        id: ent.id,
        title: ent.title,
        type: ent.type,
        priority: ent.priority,
        durationMinutes: ent.duration_minutes,
        isCompleted: true,
        dueDate: ent.due_date
      })));
    };
    initData();
  }, []);

  const t = useMemo(() => translations[lang] || translations['en'], [lang]);
  const isRTL = lang === 'ar';

  useEffect(() => {
    if (user) {
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
      document.documentElement.style.setProperty('--primary', themeColors[theme.base]);
      
      if (theme.mode === 'dark') document.body.classList.add('dark');
      else document.body.classList.remove('dark');
    }
  }, [lang, theme, user, isRTL]);

  const handleUpdateLanguage = async (newLang: Language) => {
    setLang(newLang);
    await dbService.updateUser('main_user', { language: newLang });
    setShowLangMenu(false);
  };

  const handleUpdateTheme = async (updates: Partial<ThemeConfig>) => {
    const newTheme = { ...theme, ...updates };
    setTheme(newTheme);
    await dbService.updateUser('main_user', { 
      theme_base: newTheme.base, 
      theme_mode: newTheme.mode 
    });
  };

  const handleAddTask = async (taskData: Omit<Task, 'id' | 'isCompleted'>) => {
    const entity = await dbService.addTask({
      user_id: 'main_user',
      title: taskData.title,
      type: taskData.type,
      priority: taskData.priority,
      duration_minutes: taskData.durationMinutes,
      status: 'pending',
      due_date: new Date().toISOString()
    });
    
    setTasks(prev => [{
      id: entity.id,
      title: entity.title,
      type: entity.type,
      priority: entity.priority,
      durationMinutes: entity.duration_minutes,
      isCompleted: false,
      dueDate: entity.due_date
    }, ...prev]);
  };

  const handleCompleteTask = async (id: string) => {
    await dbService.completeTask(id);
    const task = tasks.find(t => t.id === id);
    if (task) {
      setCompletedTasks(prev => [{...task, isCompleted: true}, ...prev]);
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const results = await generateSmartPlan(tasks, {
        wakeUpTime: "06:30", sleepTime: "23:00", workHoursStart: "08:30", workHoursEnd: "17:00",
        breakFrequencyMinutes: 60, userLevel: 'Professional'
      }, 'Daily');
      
      if (results.daily) {
        setCurrentPlan(results.daily);
        await dbService.savePlan({
          user_id: 'main_user',
          plan_type: 'Daily',
          content: JSON.stringify(results.daily)
        });
      }
      setActiveView('calendar');
    } catch (err) { console.error(err); } finally { setIsLoading(false); }
  };

  const renderDashboard = () => (
    <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 lg:p-14 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-20 blur-[100px] -mr-32 -mt-32"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-10">
          <div className="space-y-2 md:space-y-4">
            <h2 className="text-sm md:text-xl font-medium opacity-80">{t.welcomeBack}</h2>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight">{user?.name || t.userName} ✨</h1>
            <p className="max-w-md opacity-60 text-xs md:text-base font-medium leading-relaxed">
               {isRTL ? 'لقد أنجزت ' : 'You have completed '}
               <span className="text-primary font-black">{completedTasks.length}</span>
               {isRTL ? ' مهمة محفوظة في SQL. واصل التألق!' : ' tasks saved in SQL. Keep shining!'}
            </p>
          </div>
          <div className="w-full md:w-auto">
            <button onClick={handleGenerate} className="w-full md:w-auto px-6 md:px-8 py-3 md:py-4 bg-primary text-white font-black rounded-xl md:rounded-2xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-3">
              <Zap size={20} /> <span className="text-sm md:text-base">{t.generatePlan}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: t.pendingTasks, value: tasks.length, icon: ListTodo, color: 'text-primary', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
          { label: t.achievements, value: completedTasks.length, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: t.workTime, value: '8.5h', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { label: t.systemEfficiency, value: 'SQL OK', icon: Database, color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-900/20' }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center sm:items-center gap-3 md:gap-6 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-10 h-10 md:w-14 md:h-14 ${stat.bg} ${stat.color} rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <stat.icon size={22} className="md:size-[26px]" />
            </div>
            <div className="text-center sm:text-right overflow-hidden">
              <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5 whitespace-nowrap">{stat.label}</p>
              <p className="text-lg md:text-2xl font-black tracking-tight text-slate-800 dark:text-white truncate">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        <div className="lg:col-span-5 xl:col-span-4 space-y-6 md:space-y-8">
          <TaskForm onAddTask={handleAddTask} />
          
          {/* Active Tasks List */}
          <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-base md:text-lg font-black flex items-center gap-3 mb-6 md:mb-8 text-slate-800 dark:text-white">
              <ListTodo size={22} className="text-primary" /> {t.activeTasks}
            </h3>
            <div className="space-y-3 md:space-y-4 max-h-[250px] md:max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {tasks.length === 0 ? (
                <div className="text-center py-10 opacity-40 text-[10px] md:text-xs font-black uppercase tracking-widest">{t.noTasks}</div>
              ) : (
                tasks.map(task => (
                  <div key={task.id} className="flex items-center justify-between p-3 md:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl md:rounded-2xl border border-transparent hover:border-primary/20 transition-all group/task">
                    <div className="flex items-center gap-3 md:gap-4 overflow-hidden min-w-0">
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary flex-shrink-0"></div>
                      <span className="text-xs md:text-sm font-bold text-slate-700 dark:text-slate-300 truncate">{task.title}</span>
                    </div>
                    <button 
                      onClick={() => handleCompleteTask(task.id)}
                      className="p-1.5 md:p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg md:rounded-xl transition-all flex-shrink-0"
                      title="Mark as Completed"
                    >
                      <CircleCheck size={18} md:size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-base md:text-lg font-black flex items-center gap-3 mb-6 md:mb-8 text-slate-800 dark:text-white">
              <History size={22} className="text-emerald-500" /> {t.previousGoals}
            </h3>
            <div className="space-y-3 md:space-y-4 max-h-[250px] md:max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {completedTasks.length === 0 ? (
                <div className="text-center py-10 opacity-40 text-[10px] md:text-xs font-black uppercase tracking-widest">لا توجد إنجازات بعد.</div>
              ) : (
                completedTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-emerald-50/30 dark:bg-emerald-900/10 rounded-xl md:rounded-2xl border border-emerald-100/20 min-w-0">
                    <CheckCircle2 size={16} md:size={18} className="text-emerald-500 flex-shrink-0" />
                    <span className="text-xs md:text-sm font-bold text-slate-500 line-through truncate">{task.title}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 xl:col-span-8">
          <InspirationBoard onAdoptGoal={handleAddTask} />
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    if (isLoading) return (
      <div className="flex flex-col items-center justify-center py-24 md:py-40 gap-6 md:gap-8">
        <div className="w-14 h-14 md:w-20 md:h-20 border-4 border-slate-100 dark:border-slate-800 border-t-primary rounded-full animate-spin"></div>
        <p className="text-lg md:text-xl font-black text-slate-800 dark:text-white">{t.aiAnalyzing}</p>
      </div>
    );
    switch (activeView) {
      case 'dashboard': return renderDashboard();
      case 'calendar': return <SmartCalendar plan={currentPlan} isLoading={isLoading} selectedType={'Daily'} onTypeChange={() => {}} onGenerate={handleGenerate} />;
      case 'dual-calendar': return <DualCalendar tasks={[...tasks, ...completedTasks]} language={lang} />;
      case 'analytics': return <Analytics />;
      case 'settings': return (
        <div className="max-w-2xl mx-auto py-12 md:py-20 text-center space-y-8 md:space-y-12 bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[4rem] border border-slate-100 dark:border-slate-800 shadow-sm mx-4 md:mx-auto">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-300"><Settings size={40} md:size={50} /></div>
          <div className="space-y-2">
             <h2 className="text-2xl md:text-3xl font-black">{t.settings}</h2>
             <p className="text-sm md:text-base text-slate-400 font-bold">{user?.email}</p>
          </div>
          <div className="flex flex-col items-center gap-4 md:gap-6 px-4">
             <div className="inline-flex items-center gap-4 px-6 md:px-8 py-2 md:py-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-full font-black text-[10px] md:text-xs uppercase tracking-[0.2em] border border-emerald-100 dark:border-emerald-800">
                <Database size={16} /> {t.dbSync}
             </div>
             <div className="text-[9px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest max-w-xs leading-relaxed">
                SQL Engine: Browser Persistence (Mock SQLite)
             </div>
          </div>
        </div>
      );
      default: return renderDashboard();
    }
  };

  if (showSplash) return <WelcomeScreen onStart={() => setShowSplash(false)} />;

  return (
    <div className="flex h-screen overflow-hidden transition-colors duration-500 bg-slate-50 dark:bg-slate-950">
      <Sidebar activeView={activeView} setActiveView={setActiveView} language={lang} t={t} primaryColor="primary" />
      
      <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent">
        <header className="sticky top-0 z-40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-3xl border-b border-slate-100/50 dark:border-slate-800/50 px-4 md:px-8 lg:px-12 py-4 md:py-6 flex justify-between items-center">
          <div className="flex items-center gap-3 md:gap-5 min-w-0">
            <div onClick={() => setActiveView('dashboard')} className="w-10 h-10 md:w-12 md:h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-6 transition-transform cursor-pointer flex-shrink-0">
              <Sparkles size={20} md:size={24} />
            </div>
            <h1 className="text-lg md:text-xl lg:text-2xl font-black tracking-tight hidden sm:block truncate">{t.title}</h1>
          </div>

          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
             <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <Circle size={8} fill="currentColor" className="text-emerald-500" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Local SQL</span>
             </div>

            <div className="relative">
              <button onClick={() => { setShowLangMenu(!showLangMenu); setShowThemeMenu(false); }} className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                <Globe size={18} md:size={20} />
              </button>
              {showLangMenu && (
                <div className={`absolute top-12 md:top-14 ${isRTL ? 'left-0' : 'right-0'} w-40 md:w-48 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in zoom-in-95 duration-200`}>
                  {Object.keys(translations).map(code => (
                    <button key={code} onClick={() => handleUpdateLanguage(code as Language)} className={`w-full flex items-center justify-between p-2.5 md:p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${lang === code ? 'bg-indigo-50 dark:bg-indigo-900/20 text-primary' : 'text-slate-600 dark:text-slate-400'}`}>
                      <span className="text-[10px] md:text-xs font-black uppercase">{code}</span>
                      {lang === code && <Check size={12} md:size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button onClick={() => { setShowThemeMenu(!showThemeMenu); setShowLangMenu(false); }} className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                <Palette size={18} md:size={20} />
              </button>
              {showThemeMenu && (
                <div className={`absolute top-12 md:top-14 ${isRTL ? 'left-0' : 'right-0'} w-48 md:w-56 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl p-3 md:p-4 z-50 animate-in zoom-in-95 duration-200`}>
                  <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 md:mb-4">{t.theme}</p>
                  <div className="grid grid-cols-5 gap-2 md:gap-3 mb-4 md:mb-6">
                    {(Object.keys(themeColors) as ThemeBase[]).map(b => (
                      <button key={b} onClick={() => handleUpdateTheme({ base: b })} className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 transition-all ${theme.base === b ? 'border-primary scale-110 md:scale-125 shadow-md' : 'border-transparent'}`} style={{ backgroundColor: `rgb(${themeColors[b]})` }} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleUpdateTheme({ mode: 'light' })} className={`flex-1 py-1.5 md:py-2 rounded-lg text-[9px] md:text-[10px] font-black transition-all ${theme.mode === 'light' ? 'bg-primary text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{t.light}</button>
                    <button onClick={() => handleUpdateTheme({ mode: 'dark' })} className={`flex-1 py-1.5 md:py-2 rounded-lg text-[9px] md:text-[10px] font-black transition-all ${theme.mode === 'dark' ? 'bg-primary text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{t.dark}</button>
                  </div>
                </div>
              )}
            </div>

            <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-300"><Brain size={18} md:size={22} /></div>
          </div>
        </header>

        <div className="p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto pb-32 md:pb-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
