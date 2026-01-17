
import { UserEntity, TaskEntity, PlanEntity, AchievementEntity, Language, ThemeBase, ThemeMode, Task } from '../types';

/**
 * TimeMind Database Service
 * Mimics SQLite behaviors: Schema enforcement, Persistent Storage, and Query-like methods.
 */
class TimeMindDB {
  private storageKey = 'timemind_sql_mock';

  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(this.storageKey)) {
      const initialState = {
        users: [{
          id: 'main_user',
          name: 'علي الخزعلي',
          email: 'ali@timemind.ai',
          language: 'ar',
          theme_base: 'classic',
          theme_mode: 'light',
          created_at: new Date().toISOString()
        }],
        tasks: [],
        plans: [],
        achievements: [{
          user_id: 'main_user',
          points: 0,
          streak: 0,
          updated_at: new Date().toISOString()
        }]
      };
      localStorage.setItem(this.storageKey, JSON.stringify(initialState));
    }
  }

  private getState() {
    return JSON.parse(localStorage.getItem(this.storageKey) || '{}');
  }

  private saveState(state: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(state));
  }

  // --- Users API ---
  async getUser(id: string = 'main_user'): Promise<UserEntity> {
    const state = this.getState();
    return state.users.find((u: UserEntity) => u.id === id);
  }

  async updateUser(id: string, updates: Partial<UserEntity>) {
    const state = this.getState();
    state.users = state.users.map((u: UserEntity) => 
      u.id === id ? { ...u, ...updates } : u
    );
    this.saveState(state);
  }

  // --- Tasks API ---
  async getTasks(userId: string = 'main_user', status?: 'pending' | 'completed'): Promise<TaskEntity[]> {
    const state = this.getState();
    let tasks = state.tasks.filter((t: TaskEntity) => t.user_id === userId);
    if (status) tasks = tasks.filter((t: TaskEntity) => t.status === status);
    return tasks.sort((a: TaskEntity, b: TaskEntity) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async addTask(task: Omit<TaskEntity, 'id' | 'created_at'>): Promise<TaskEntity> {
    const state = this.getState();
    const newEntry: TaskEntity = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      due_date: task.due_date || new Date().toISOString()
    };
    state.tasks.push(newEntry);
    this.saveState(state);
    return newEntry;
  }

  async completeTask(taskId: string) {
    const state = this.getState();
    state.tasks = state.tasks.map((t: TaskEntity) => 
      t.id === taskId ? { ...t, status: 'completed' } : t
    );
    this.saveState(state);
  }

  // --- Plans API ---
  async savePlan(plan: Omit<PlanEntity, 'id' | 'created_at'>) {
    const state = this.getState();
    const newPlan: PlanEntity = {
      ...plan,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };
    state.plans.push(newPlan);
    this.saveState(state);
    return newPlan;
  }

  async getLatestPlan(userId: string = 'main_user', type: string): Promise<PlanEntity | null> {
    const state = this.getState();
    const plans = state.plans
      .filter((p: PlanEntity) => p.user_id === userId && p.plan_type === type)
      .sort((a: PlanEntity, b: PlanEntity) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return plans[0] || null;
  }
}

export const dbService = new TimeMindDB();
