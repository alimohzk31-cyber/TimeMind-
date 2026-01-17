
import React from 'react';
import { ScheduledEvent, TaskType } from '../types';
import { Brain, Clock, ChevronLeft } from 'lucide-react';

interface DailyScheduleViewProps {
  schedule: ScheduledEvent[];
  aiAnalysis: string;
}

const typeColors: Record<TaskType, string> = {
  'Work': 'bg-blue-100 text-blue-700 border-blue-200',
  'Study': 'bg-purple-100 text-purple-700 border-purple-200',
  'Family': 'bg-pink-100 text-pink-700 border-pink-200',
  'Self-Dev': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  'Worship': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Sports': 'bg-orange-100 text-orange-700 border-orange-200',
  'Rest': 'bg-slate-100 text-slate-700 border-slate-200',
};

const DailyScheduleView: React.FC<DailyScheduleViewProps> = ({ schedule, aiAnalysis }) => {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <Brain size={24} />
          <h3 className="text-xl font-bold">تحليل الذكاء الاصطناعي ليومك</h3>
        </div>
        <p className="text-indigo-50 leading-relaxed text-sm">
          {aiAnalysis || "قم بإضافة المهام والضغط على 'توليد الجدول الذكي' لتحليل يومك."}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">الجدول الزمني المقترح</h3>
          <span className="text-xs font-medium text-slate-400">اليوم: {new Date().toLocaleDateString('ar-EG')}</span>
        </div>

        <div className="relative p-6">
          <div className="absolute top-0 right-10 bottom-0 w-px bg-slate-100"></div>
          
          <div className="space-y-8 relative">
            {schedule.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-slate-400">لا توجد أحداث مجدولة بعد.</p>
              </div>
            ) : (
              // Added safety check for startTime being optional/undefined during sort
              schedule.sort((a,b) => (a.startTime || '').localeCompare(b.startTime || '')).map((event, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="w-16 pt-1 text-sm font-bold text-slate-400 text-left">
                    {event.startTime}
                  </div>
                  
                  <div className="relative flex-1">
                    <div className="absolute -right-[1.9rem] top-2.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-white transition-all group-hover:scale-125"></div>
                    
                    <div className={`p-4 rounded-xl border transition-all hover:shadow-md ${typeColors[event.type] || 'bg-slate-50 border-slate-100'}`}>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold">{event.title}</h4>
                        <span className="text-xs opacity-75">{event.durationMinutes} دقيقة</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs opacity-75 font-medium">
                        <Clock size={12} />
                        <span>من {event.startTime} إلى {event.endTime}</span>
                        <span className="mx-1">•</span>
                        <span>{event.priority} Priority</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyScheduleView;
