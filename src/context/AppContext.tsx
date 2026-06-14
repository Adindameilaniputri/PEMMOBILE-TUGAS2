// src/context/AppContext.tsx
import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
  ReactNode,
} from 'react';
import { Course, StudentProfile, AppSettings, AppState } from '../types';
import * as Storage from '../utils/storage';
import { syncCoursesToDb } from '../utils/database';

// ─── Actions ────────────────────────────────────────────────────────────────

type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'SET_PROFILE'; payload: StudentProfile }
  | { type: 'SET_SETTINGS'; payload: AppSettings };

// ─── Reducer ────────────────────────────────────────────────────────────────

const initialState: AppState = {
  courses: [],
  profile: Storage.DEFAULT_PROFILE,
  settings: Storage.DEFAULT_SETTINGS,
  isLoading: false,
  error: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SET_COURSES':
      return { ...state, courses: action.payload, isLoading: false, error: null };
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload };
    default:
      return state;
  }
}

// ─── Context value type ─────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  // Courses
  loadCourses: () => Promise<void>;
  addCourse: (data: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateCourse: (course: Course) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  // Profile
  updateProfile: (profile: StudentProfile) => Promise<void>;
  // Settings
  updateSettings: (settings: AppSettings) => Promise<void>;
  // Utils
  clearError: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

// ─── Provider ───────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Boot: load everything from AsyncStorage ────────────────────────────

  useEffect(() => {
    (async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const [courses, profile, settings] = await Promise.all([
          Storage.getCourses(),
          Storage.getProfile(),
          Storage.getSettings(),
        ]);
        dispatch({ type: 'SET_COURSES', payload: courses });
        dispatch({ type: 'SET_PROFILE', payload: profile });
        dispatch({ type: 'SET_SETTINGS', payload: settings });
        // Sync into SQLite cache
        await syncCoursesToDb(courses);
      } catch (e: any) {
        dispatch({ type: 'SET_ERROR', payload: e.message ?? 'Gagal memuat data' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    })();
  }, []);

  // ── Courses ───────────────────────────────────────────────────────────

  const loadCourses = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const courses = await Storage.getCourses();
      dispatch({ type: 'SET_COURSES', payload: courses });
      await syncCoursesToDb(courses);
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const addCourse = useCallback(
    async (data: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const now = new Date().toISOString();
        const course: Course = {
          ...data,
          id: `course_${Date.now()}`,
          createdAt: now,
          updatedAt: now,
        };
        const updated = await Storage.addCourse(course);
        dispatch({ type: 'SET_COURSES', payload: updated });
        await syncCoursesToDb(updated);
      } catch (e: any) {
        dispatch({ type: 'SET_ERROR', payload: e.message });
        throw e;
      }
    },
    []
  );

  const updateCourse = useCallback(async (course: Course) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const updated = await Storage.updateCourse({
        ...course,
        updatedAt: new Date().toISOString(),
      });
      dispatch({ type: 'SET_COURSES', payload: updated });
      await syncCoursesToDb(updated);
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  const deleteCourse = useCallback(async (id: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const updated = await Storage.deleteCourse(id);
      dispatch({ type: 'SET_COURSES', payload: updated });
      await syncCoursesToDb(updated);
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  // ── Profile ───────────────────────────────────────────────────────────

  const updateProfile = useCallback(async (profile: StudentProfile) => {
    try {
      await Storage.saveProfile(profile);
      dispatch({ type: 'SET_PROFILE', payload: profile });
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  // ── Settings ──────────────────────────────────────────────────────────

  const updateSettings = useCallback(async (settings: AppSettings) => {
    try {
      await Storage.saveSettings(settings);
      dispatch({ type: 'SET_SETTINGS', payload: settings });
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null });
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        loadCourses,
        addCourse,
        updateCourse,
        deleteCourse,
        updateProfile,
        updateSettings,
        clearError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
