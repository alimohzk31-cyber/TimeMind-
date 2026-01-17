
import { GoogleGenAI, Type } from "@google/genai";
import { Task, UserPreferences, AIPlan, ScheduleType, ScopeInput, MultipleAIPlans } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSmartPlan = async (
  tasks: Task[],
  prefs: UserPreferences,
  type: ScheduleType | 'Comprehensive',
  scopeInput?: ScopeInput
): Promise<MultipleAIPlans> => {
  const prompt = `
    أنت خبير عالمي في إدارة الوقت، الهندسة البشرية، والذكاء الزماني (Temporal Intelligence). 
    مهمتك هي العمل كمستشار استراتيجي للمستخدم لبناء "نظام تشغيل للحياة" (Life OS).
    
    النمط المطلوب: ${type === 'Comprehensive' ? 'هيكل زمني شامل (سنوي، شهري، أسبوعي، يومي)' : type}
    
    بروفايل المستخدم:
    - المستوى الإنتاجي: ${prefs.userLevel}
    - النطاق الزمني: الاستيقاظ ${prefs.wakeUpTime}، النوم ${prefs.sleepTime}
    - ساعات الذروة المتوقعة: ${prefs.workHoursStart} - ${prefs.workHoursEnd}
    
    ${scopeInput ? `
    المتغيرات الاستراتيجية:
    - الرؤية والأفكار: ${scopeInput.notes}
    - الهدف الذهبي (North Star Goal): ${scopeInput.mainGoal}
    - سياق إضافي: ${scopeInput.additionalInfo || 'لا يوجد'}
    ` : ''}

    المهام المدخلة في النظام:
    ${tasks.map(t => `- [${t.priority}] ${t.title} (${t.durationMinutes} دقيقة) [الفئة: ${t.type}]`).join('\n')}
    
    المطلوب:
    1. توزيع ذكي للمهام يعتمد على "مبدأ باريتو" (80/20) وإدارة الطاقة بدلاً من إدارة الوقت فقط.
    2. تضمين "جلسات تدفق" (Deep Work/Flow Sessions) للمهام عالية الأولوية.
    3. صياغة "رؤية استراتيجية" (Strategic Reasoning) تشرح للمستخدم "لماذا" تم ترتيب الجدول بهذا الشكل.
    4. نصائح احترافية تعتمد على علم الأعصاب (مثل نوافذ الدوبامين، الساعات البيولوجية).
    
    يجب أن يكون الإخراج باللغة العربية الفصحى، بأسلوب نخبوي، ملهم، وعملي جداً.
  `;

  try {
    const eventSchema = {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        type: { type: Type.STRING },
        priority: { type: Type.STRING },
        startTime: { type: Type.STRING },
        endTime: { type: Type.STRING },
        day: { type: Type.STRING },
        week: { type: Type.NUMBER },
        quarter: { type: Type.STRING },
        durationMinutes: { type: Type.NUMBER },
        isFocusSession: { type: Type.BOOLEAN }
      },
      required: ["title", "type"]
    };

    const planSchema = {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING },
        events: { type: Type.ARRAY, items: eventSchema },
        aiAnalysis: { type: Type.STRING, description: "الرؤية الاستراتيجية لهذا النطاق الزمني." },
        focusTips: { type: Type.ARRAY, items: { type: Type.STRING } },
        scopeMetrics: {
          type: Type.OBJECT,
          properties: {
            dailyGoal: { type: Type.STRING },
            energyPeakTime: { type: Type.STRING },
            weeklyPeakDay: { type: Type.STRING },
            weeklyRestDay: { type: Type.STRING },
            monthlyProgress: { type: Type.NUMBER },
            yearlyMilestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  period: { type: Type.STRING }
                }
              }
            }
          }
        }
      },
      required: ["events", "aiAnalysis", "focusTips", "type"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            daily: planSchema,
            weekly: planSchema,
            monthly: planSchema,
            yearly: planSchema,
            summary: { type: Type.STRING, description: "خلاصة تنفيذية للنظام الكامل." }
          },
          required: ["summary"]
        },
        thinkingConfig: { thinkingBudget: 12000 }
      }
    });

    const text = response.text || "{}";
    const parsed = JSON.parse(text);
    return parsed as MultipleAIPlans;
  } catch (error) {
    console.error("AI Holistic Generation Error:", error);
    throw new Error("فشل الذكاء الاصطناعي في صياغة الاستراتيجية. يرجى المحاولة مرة أخرى.");
  }
};
