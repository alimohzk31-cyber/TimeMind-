
import React from 'react';
import { 
  Calendar, 
  Settings, 
  BarChart2, 
  Layout, 
  Target,
  Sparkles,
  Layers,
  Zap,
  CalendarDays
} from 'lucide-react';
import { Language } from '../types';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  language: Language;
  t: any;
  primaryColor: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, language, t }) => {
  const isRTL = language === 'ar';
  
  const menuItems = [
    { id: 'dashboard', icon: Layout, label: t.dashboard },
    { id: 'dual-calendar', icon: CalendarDays, label: isRTL ? 'التقويم' : 'Calendar' },
    { id: 'calendar', icon: Calendar, label: isRTL ? 'الجدولة' : 'Schedule' },
    { id: 'analytics', icon: BarChart2, label: t.analytics },
    { id: 'settings', icon: Settings, label: t.settings },
  ];

  return (
    <>
      <aside className={`hidden md:flex w-24 lg:w-72 xl:w-80 h-screen bg-white dark:bg-slate-900 ${isRTL ? 'border-l' : 'border-r'} border-slate-100 dark:border-slate-800 flex-col sticky top-0 z-50`}>
        <div className="p-6 lg:p-10 flex items-center justify-center lg:justify-start gap-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl transform hover:rotate-6 transition-transform cursor-pointer">
            <Sparkles size={26} />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-xl font-black text-slate-800 dark:text-white leading-none">TimeMind</h1>
            <span className="text-[9px] text-primary font-black tracking-widest uppercase mt-1.5 block">Temporal Core</span>
          </div>
        </div>

        <nav className="flex-1 px-4 lg:px-6 py-4">
          <ul className="space-y-2 lg:space-y-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveView(item.id)}
                    className={`w-full flex items-center justify-center lg:justify-start gap-5 px-4 lg:px-6 py-4 lg:py-5 rounded-2xl lg:rounded-3xl transition-all duration-300 relative group overflow-hidden ${
                      isActive 
                      ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' 
                      : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    <Icon size={24} className={isActive ? 'text-primary' : 'group-hover:scale-110 transition-transform'} />
                    <span className="hidden lg:block font-bold text-sm tracking-wide">{item.label}</span>
                    {isActive && <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} top-2 bottom-2 w-1.5 bg-primary rounded-full hidden lg:block`}></div>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-8 hidden lg:block">
          <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-2xl relative overflow-hidden group border border-white/5">
            <div className="relative z-10 space-y-4">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-60">
                <span>Core Sync</span>
                <Zap size={12} className="text-amber-400" />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[94%] rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-950/90 backdrop-blur-3xl border-t border-slate-100 dark:border-slate-800 px-2 pb-8 pt-3 z-50 flex items-center justify-around">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary scale-110' : 'text-slate-400'}`}
            >
              <div className={`p-2.5 rounded-xl transition-all ${isActive ? 'bg-primary text-white shadow-lg' : ''}`}>
                <Icon size={20} />
              </div>
              <span className="text-[7px] font-black uppercase tracking-tighter">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Sidebar;
