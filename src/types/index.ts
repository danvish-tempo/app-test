export type GoalType = 'gym' | 'coding' | 'reading' | 'meditation' | 'custom';
export type ProofType = 'image' | 'timer';
export type DayStatus = 'pending' | 'completed' | 'missed';

export type Screen =
  | 'onboarding-intro'
  | 'onboarding-goal'
  | 'onboarding-commit'
  | 'home'
  | 'proof'
  | 'progress'
  | 'streak-reset'
  | 'daily-goals';

export type DailyGoalSlot = 'high-impact' | 'been-avoiding' | 'quick-win';

export interface DailyGoal {
  slot: DailyGoalSlot;
  text: string;
  completed: boolean;
}

export interface DailyGoalsDay {
  date: string;
  goals: [DailyGoal, DailyGoal, DailyGoal];
}

export interface User {
  id: string;
  goalType: GoalType;
  customGoalName?: string;
  goalCreatedAt: string;
  currentStreak: number;
  bestStreak: number;
  lastCheckinDate: string | null;
  consecutiveMisses: number;
}

export interface Checkin {
  id: string;
  date: string;
  proofType: ProofType;
  proofData: string;
  duration?: number;
  note?: string;
  timestamp: string;
}

export interface StreakHistory {
  streakLength: number;
  endedAt: string;
}

export interface PendingGoal {
  goalType: GoalType;
  customGoalName?: string;
}

export type Theme = 'dark' | 'light';

export interface AppState {
  user: User | null;
  checkins: Checkin[];
  streakHistory: StreakHistory[];
  currentScreen: Screen;
  pendingGoal?: PendingGoal;
  dailyGoals: DailyGoalsDay | null;
  activeMode: 'streak' | 'goals';
  theme: Theme;
}
