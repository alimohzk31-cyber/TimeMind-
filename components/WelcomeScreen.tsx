
import React, { useState, useEffect } from 'react';
import { Sparkles, Clock, Building2, Layout, FileText, Zap, ChevronLeft } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1504868584819-f8e905b6dc79?auto=format&fit=crop&q=80&w=1000",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 overflow-hidden font-cairo">
      {/* Background Images with better centering for mobile */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[2500ms] ease-in-out ${
            index === currentImageIndex ? 'opacity-25 scale-110' : 'opacity-0 scale-105'
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            filter: 'grayscale(40%) contrast(115%)',
          }}
        />
      ))}

      {/* Deep Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/40 to-slate-950/95" />
      
      {/* Dynamic Light Orbs */}
      <div className="absolute -top-20 -right-20 w-48 h-48 md:w-80 md:h-80 bg-indigo-600/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-emerald-600/10 rounded-full blur-[100px] md:blur-[150px] animate-pulse delay-1000" />

      {/* Responsive Content Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto text-center px-6 py-12 flex flex-col justify-between h-full lg:h-auto lg:space-y-16">
        
        {/* Top Section: Logo & Brand */}
        <div className="space-y-6 mt-10 lg:mt-0 animate-in fade-in slide-in-from-top-10 duration-1000">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl animate-bounce duration-[4000ms]">
            <Sparkles size={32} className="text-indigo-400 md:hidden" />
            <Sparkles size={48} className="text-indigo-400 hidden md:block" />
          </div>
          <div className="space-y-3 md:space-y-5">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter">
              TimeMind <span className="text-indigo-400">AI</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-xl font-bold max-w-sm md:max-w-lg mx-auto leading-relaxed">
              حوّل فوضى يومك إلى سيمفونية من الإنجاز بلمسة ذكاء اصطناعي.
            </p>
          </div>
        </div>

        {/* Middle Section: Call to Action */}
        <div className="relative group animate-in zoom-in duration-700 delay-300 px-4">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-[2rem] blur-lg opacity-30 group-hover:opacity-100 transition duration-1000"></div>
          <button
            onClick={onStart}
            className="relative w-full sm:w-auto px-10 py-5 md:px-20 md:py-8 bg-white text-slate-950 text-xl md:text-3xl font-black rounded-3xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-4 md:gap-6"
          >
            <span>وقتك ثمين</span>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
              <Clock size={20} className="md:hidden" />
              <Clock size={24} className="hidden md:block" />
            </div>
          </button>
        </div>

        {/* Bottom Section: Feature Badges (Optimized for Mobile) */}
        <div className="pb-10 lg:pb-0 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
             <div className="flex flex-col items-center gap-1 md:gap-3">
                <div className="p-3 bg-white/5 rounded-2xl"><Building2 size={20} className="text-white" /></div>
                <span className="text-[9px] md:text-[11px] text-white font-black uppercase tracking-widest text-center">أتمتة الأعمال</span>
             </div>
             <div className="flex flex-col items-center gap-1 md:gap-3">
                <div className="p-3 bg-white/5 rounded-2xl"><Layout size={20} className="text-white" /></div>
                <span className="text-[9px] md:text-[11px] text-white font-black uppercase tracking-widest text-center">خرائط زمنية</span>
             </div>
             <div className="flex flex-col items-center gap-1 md:gap-3">
                <div className="p-3 bg-white/5 rounded-2xl"><FileText size={20} className="text-white" /></div>
                <span className="text-[9px] md:text-[11px] text-white font-black uppercase tracking-widest text-center">تحليلات دقيقة</span>
             </div>
             <div className="flex flex-col items-center gap-1 md:gap-3">
                <div className="p-3 bg-white/5 rounded-2xl"><Zap size={20} className="text-white" /></div>
                <span className="text-[9px] md:text-[11px] text-white font-black uppercase tracking-widest text-center">أداء فائق</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
