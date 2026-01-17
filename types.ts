
export type Priority = 'High' | 'Medium' | 'Low';
export type TaskType = 'Work' | 'Study' | 'Family' | 'Self-Dev' | 'Worship' | 'Sports' | 'Rest';
export type ScheduleType = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

export type Language = 'ar' | 'en' | 'fr' | 'es' | 'de' | 'tr' | 'hi' | 'pt' | 'zh' | 'ja';

export type ThemeBase = 'classic' | 'gold' | 'red' | 'pink' | 'charcoal';
export type ThemeMode = 'light' | 'dark';

export interface ThemeConfig {
  base: ThemeBase;
  mode: ThemeMode;
}

// SQL Database Entities
export interface UserEntity {
  id: string;
  name: string;
  email: string;
  language: Language;
  theme_base: ThemeBase;
  theme_mode: ThemeMode;
  created_at: string;
}

export interface TaskEntity {
  id: string;
  user_id: string;
  title: string;
  type: TaskType;
  priority: Priority;
  duration_minutes: number;
  status: 'pending' | 'completed';
  created_at: string;
  due_date: string;
}

export interface PlanEntity {
  id: string;
  user_id: string;
  plan_type: ScheduleType;
  content: string; // JSON string for SQLite storage
  created_at: string;
}

export interface AchievementEntity {
  user_id: string;
  points: number;
  streak: number;
  updated_at: string;
}

// UI Types (Mapped from entities)
export interface Task {
  id: string;
  title: string;
  type: TaskType;
  priority: Priority;
  durationMinutes: number;
  isCompleted: boolean;
  description?: string;
  dueDate?: string;
}

export interface ScheduledEvent extends Task {
  startTime?: string; 
  endTime?: string;
  day?: string; 
  week?: number; 
  month?: string;
  quarter?: string;
  isFocusSession?: boolean;
}

export interface AIPlan {
  type: ScheduleType;
  events: ScheduledEvent[];
  aiAnalysis: string;
  focusTips: string[];
  scopeMetrics?: {
    dailyGoal?: string;
    energyPeakTime?: string;
    weeklyPeakDay?: string;
    weeklyRestDay?: string;
    monthlyProgress?: number;
    yearlyMilestones?: { title: string; period: string }[];
  };
}

export interface MultipleAIPlans {
  daily?: AIPlan;
  weekly?: AIPlan;
  monthly?: AIPlan;
  yearly?: AIPlan;
  summary: string;
}

export interface UserPreferences {
  wakeUpTime: string;
  sleepTime: string;
  workHoursStart: string;
  workHoursEnd: string;
  breakFrequencyMinutes: number;
  userLevel: 'Beginner' | 'Professional';
  primaryGoal?: string;
}

export interface ScopeInput {
  notes: string;
  mainGoal: string;
  additionalInfo?: string;
}
