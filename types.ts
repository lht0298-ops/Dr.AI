export enum Role {
  USER = 'user',
  MODEL = 'model'
}

export type UserRole = 'user' | 'manager';

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  image?: string; // Base64 string for displayed images
  timestamp: number;
}

export interface HealthMetric {
  date: string;
  steps: number;
  caloriesBurned: number;
  waterIntake: number; // in ml
  sleepHours: number;
}

export interface MealPlanItem {
  meal: string;
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
  description: string;
}

export interface DailyMealPlan {
  day: string;
  meals: MealPlanItem[];
}

export interface ScreeningData {
  age: string;
  gender: string;
  history: string; // Family history
  habits: string; // Smoking, drinking, exercise
  symptoms: string;
}

export interface ScreeningReport {
  id: string;
  userId: string;
  userName: string;
  timestamp: number;
  inputData: ScreeningData;
  aiResult: string;
}

export interface CellularData {
  nadLevel: string;     // NAD+ 水平 (µM)
  telomereLength: string; // 端粒长度 (T/S Ratio or kb)
  crp: string;          // C-反应蛋白 (炎症指标)
  oxidativeStress: string; // 氧化应激指数
  age: string;          // 实际年龄
}

export interface LifestyleData {
  age: string;
  sleep: string;      // 睡眠质量
  diet: string;       // 饮食习惯
  exercise: string;   // 运动频率
  stress: string;     // 压力水平
  energy: string;     // 精力水平
}

export interface CellularAnalysisResult {
  report: string;
  biologicalAge: number;
  scores: {
    nad: number;
    telomere: number;
    inflammation: number;
    oxidative: number;
    mitochondria: number;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export enum AppRoute {
  DASHBOARD = '/',
  CHAT = '/chat',
  MEAL_PLANNER = '/meal-planner',
  SCREENING = '/screening',
  CELLULAR_HEALTH = '/cellular-health',
  ABOUT = '/about',
  SETTINGS = '/settings',
  LOGIN = '/login',
  REGISTER = '/register',
  MANAGER_PORTAL = '/manager-portal'
}