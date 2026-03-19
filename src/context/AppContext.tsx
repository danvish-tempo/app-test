import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
  type Dispatch,
} from 'react';
import type { AppState, User, Checkin, GoalType, Screen, StreakHistory, PendingGoal, DailyGoalSlot, DailyGoalsDay, Theme } from '../types';
import { loadState, saveState } from '../utils/storage';
import { getToday, isSameDay } from '../utils/dates';
import { generateId } from '../utils/id';

// Actions
type Action =
  | { type: 'LOAD_STATE'; payload: AppState }
  | { type: 'SET_SCREEN'; payload: Screen }
  | { type: 'SET_PENDING_GOAL'; payload: PendingGoal }
  | { type: 'CONFIRM_GOAL' }
  | { type: 'SUBMIT_CHECKIN'; payload: Omit<Checkin, 'id' | 'date' | 'timestamp'> }
  | { type: 'RECORD_MISS'; payload: { misses: number } }
  | { type: 'RESET_STREAK' }
  | { type: 'ACKNOWLEDGE_RESET' }
  | { type: 'SET_ACTIVE_MODE'; payload: 'streak' | 'goals' }
  | { type: 'SET_DAILY_GOAL_TEXT'; payload: { slot: DailyGoalSlot; text: string } }
  | { type: 'TOGGLE_DAILY_GOAL'; payload: { slot: DailyGoalSlot } }
  | { type: 'RESET_DAILY_GOALS' }
  | { type: 'SET_THEME'; payload: Theme };

const initialState: AppState = {
  user: null,
  checkins: [],
  streakHistory: [],
  currentScreen: 'onboarding-intro',
  dailyGoals: null,
  activeMode: 'streak',
  theme: 'dark',
};

function ensureTodayGoals(existing: DailyGoalsDay | null): DailyGoalsDay {
  const today = getToday();
  if (existing && isSameDay(existing.date, today)) return existing;
  return {
    date: today,
    goals: [
      { slot: 'high-impact', text: '', completed: false },
      { slot: 'been-avoiding', text: '', completed: false },
      { slot: 'quick-win', text: '', completed: false },
    ],
  };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return {
        ...action.payload,
        dailyGoals: action.payload.dailyGoals ?? null,
        activeMode: action.payload.activeMode ?? 'streak',
        theme: action.payload.theme ?? 'dark',
      };

    case 'SET_SCREEN':
      return { ...state, currentScreen: action.payload };

    case 'SET_PENDING_GOAL':
      return {
        ...state,
        pendingGoal: action.payload,
        currentScreen: 'onboarding-commit',
      };

    case 'CONFIRM_GOAL': {
      if (!state.pendingGoal) return state;
      const user: User = {
        id: generateId(),
        goalType: state.pendingGoal.goalType,
        customGoalName: state.pendingGoal.customGoalName,
        goalCreatedAt: getToday(),
        currentStreak: 0,
        bestStreak: 0,
        lastCheckinDate: null,
        consecutiveMisses: 0,
      };
      return { ...state, user, pendingGoal: undefined, currentScreen: 'home' };
    }

    case 'SUBMIT_CHECKIN': {
      if (!state.user) return state;
      const today = getToday();
      if (state.user.lastCheckinDate && isSameDay(state.user.lastCheckinDate, today)) {
        return state;
      }
      const checkin: Checkin = {
        id: generateId(),
        date: today,
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      const newStreak = state.user.currentStreak + 1;
      return {
        ...state,
        checkins: [...state.checkins, checkin],
        user: {
          ...state.user,
          currentStreak: newStreak,
          bestStreak: Math.max(state.user.bestStreak, newStreak),
          lastCheckinDate: today,
          consecutiveMisses: 0,
        },
        currentScreen: 'home',
      };
    }

    case 'RECORD_MISS': {
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          consecutiveMisses: action.payload.misses,
        },
      };
    }

    case 'RESET_STREAK': {
      if (!state.user) return state;
      const history: StreakHistory = {
        streakLength: state.user.currentStreak,
        endedAt: getToday(),
      };
      return {
        ...state,
        user: {
          ...state.user,
          currentStreak: 0,
          consecutiveMisses: 0,
        },
        streakHistory:
          state.user.currentStreak > 0
            ? [...state.streakHistory, history]
            : state.streakHistory,
        currentScreen: 'streak-reset',
      };
    }

    case 'ACKNOWLEDGE_RESET':
      return { ...state, currentScreen: 'home' };

    case 'SET_ACTIVE_MODE': {
      const screen = action.payload === 'goals' ? 'daily-goals' : 'home';
      return { ...state, activeMode: action.payload, currentScreen: screen as Screen };
    }

    case 'SET_DAILY_GOAL_TEXT': {
      const dailyGoals = ensureTodayGoals(state.dailyGoals);
      const goals = dailyGoals.goals.map(g =>
        g.slot === action.payload.slot && !g.completed
          ? { ...g, text: action.payload.text }
          : g,
      ) as [typeof dailyGoals.goals[0], typeof dailyGoals.goals[1], typeof dailyGoals.goals[2]];
      return { ...state, dailyGoals: { ...dailyGoals, goals } };
    }

    case 'TOGGLE_DAILY_GOAL': {
      if (!state.dailyGoals) return state;
      const goals = state.dailyGoals.goals.map(g =>
        g.slot === action.payload.slot && g.text.trim() !== ''
          ? { ...g, completed: !g.completed }
          : g,
      ) as [typeof state.dailyGoals.goals[0], typeof state.dailyGoals.goals[1], typeof state.dailyGoals.goals[2]];
      return { ...state, dailyGoals: { ...state.dailyGoals, goals } };
    }

    case 'RESET_DAILY_GOALS':
      return { ...state, dailyGoals: null };

    case 'SET_THEME':
      return { ...state, theme: action.payload };

    default:
      return state;
  }
}

const StateContext = createContext<AppState>(initialState);
const DispatchContext = createContext<Dispatch<Action>>(() => {});

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = loadState<AppState>();
    if (saved) {
      dispatch({ type: 'LOAD_STATE', payload: saved });
    }
  }, []);

  // Persist to localStorage on every state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [state.theme]);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

export function useAppState() {
  return useContext(StateContext);
}

export function useAppDispatch() {
  return useContext(DispatchContext);
}
