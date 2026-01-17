
import React from 'react';
import { Sparkles, Trophy, Lightbulb, Users, Plus, Target, Heart, Briefcase, BookOpen } from 'lucide-react';
import { Task, TaskType, Priority } from '../types';

interface InspirationBoardProps {
  onAdoptGoal: (task: Omit<Task, 'id' | 'isCompleted'>) => void;
}

const InspirationBoard: React.FC<InspirationBoardProps> = ({ onAdoptGoal }) => {
  const expertGoals = [
    {
      title: "التخطيط العميق لليوم التالي",
      expert: "إيلون ماسك - ريادة أعمال",
      type: "Work" as TaskType,
      priority: "High" as Priority,
      duration: 15,
      desc: "خصص 15 دقيقة قبل النوم لترتيب أولويات الغد بدقة.",
      icon: Briefcase,
      color: "bg-blue-500"
    },
    {
      title: "جلسة التأمل الصباحي",
      expert: "د. أندرو هوبرمان - علم الأعصاب",
      type: "Self-Dev" as TaskType,
      priority: "Medium" as Priority,
      duration: 10,
      desc: "تنفس بعمق لزيادة الدوبامين والتركيز الطبيعي.",
      icon: Heart,
      color: "bg-emerald-500"
    },
    {
      title: "قراءة 10 صفحات مركزة",
      expert: "وارن بافيت - استثمار",
      type: "Study" as TaskType,
      priority: "Medium" as Priority,
      duration: 20,
      desc: "المعرفة تتراكم مثل الفائدة المركبة، ابدأ اليوم.",
      icon: BookOpen,
      color: "bg-purple-500"
    }
  ];

  const motivationalGoals = [
    { title: "شرب 2 لتر ماء", type: "Sports" as TaskType, icon: Target },
    { title: "المشي لـ 15 دقيقة", type: "Sports" as TaskType, icon: Zap },
    { title: "ترتيب مساحة العمل", type: "Work" as TaskType, icon: Layout },
    { title: "كتابة 3 أشياء ممتن لها", type: "Self-Dev" as TaskType, icon: Sparkles }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-left-6 duration-700">
      {/* Expert Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Users size={20} />
            </div>
            توصيات الخبراء العالميّين
          </h3>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">منتقاة بعناية</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertGoals.map((goal, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 ${goal.color} opacity-5 rounded-bl-full group-hover:scale-110 transition-transform`} />
              <div className="relative z-10 space-y-4">
                <div className={`w-12 h-12 ${goal.color} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                  <goal.icon size={22} />
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-lg leading-tight group-hover:text-indigo-600 transition-colors">{goal.title}</h4>
                  <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-tighter">{goal.expert}</p>
                </div>
                <p className="text-xs text-slate-500 font-bold leading-relaxed">{goal.desc}</p>
                <button 
                  onClick={() => onAdoptGoal({ title: goal.title, type: goal.type, priority: goal.priority, durationMinutes: goal.duration })}
                  className="w-full py-4 bg-slate-50 text-slate-800 font-black rounded-xl hover:bg-indigo-600 hover:text-white transition-all text-[11px] flex items-center justify-center gap-2 group/btn"
                >
                  <Plus size={14} className="group-hover/btn:rotate-90 transition-transform" />
                  إضافة لمساري الزمني
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Motivation Section */}
      <section className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <Trophy size={100} />
        </div>
        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-white/10 rounded-xl">
               <Zap size={20} className="text-amber-400" />
             </div>
             <h3 className="text-xl font-black">أهداف تحفيزية سريعة</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            {motivationalGoals.map((goal, i) => (
              <button 
                key={i}
                onClick={() => onAdoptGoal({ title: goal.title, type: goal.type, priority: 'Low', durationMinutes: 10 })}
                className="px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl flex items-center gap-3 transition-all group/goal"
              >
                <goal.icon size={16} className="text-indigo-400 group-hover/goal:scale-125 transition-transform" />
                <span className="text-sm font-bold">{goal.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InspirationBoard;
import { Zap, Layout } from 'lucide-react';
