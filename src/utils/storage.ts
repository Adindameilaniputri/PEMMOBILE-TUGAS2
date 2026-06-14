// src/utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Course, StudentProfile, AppSettings } from '../types';

const KEYS = {
  COURSES: '@eduguide:courses',
  PROFILE: '@eduguide:profile',
  SETTINGS: '@eduguide:settings',
  CACHE_TIMESTAMP: '@eduguide:cache_ts',
};

// ─── Courses ────────────────────────────────────────────────────────────────

export const getCourses = async (): Promise<Course[]> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.COURSES);
    return raw ? (JSON.parse(raw) as Course[]) : [];
  } catch (e) {
    console.error('getCourses error:', e);
    return [];
  }
};

export const saveCourses = async (courses: Course[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.COURSES, JSON.stringify(courses));
    await AsyncStorage.setItem(KEYS.CACHE_TIMESTAMP, Date.now().toString());
  } catch (e) {
    console.error('saveCourses error:', e);
    throw new Error('Gagal menyimpan mata kuliah');
  }
};

export const addCourse = async (course: Course): Promise<Course[]> => {
  const courses = await getCourses();
  const updated = [...courses, course];
  await saveCourses(updated);
  return updated;
};

export const updateCourse = async (updated: Course): Promise<Course[]> => {
  const courses = await getCourses();
  const list = courses.map((c) => (c.id === updated.id ? updated : c));
  await saveCourses(list);
  return list;
};

export const deleteCourse = async (id: string): Promise<Course[]> => {
  const courses = await getCourses();
  const list = courses.filter((c) => c.id !== id);
  await saveCourses(list);
  return list;
};

// ─── Profile ────────────────────────────────────────────────────────────────

export const DEFAULT_PROFILE: StudentProfile = {
  nim: '233510446',
  name: 'Adinda Meilani Putri',
  semester: 6,
  major: 'Teknik Informatika',
  email: 'adindameilaniputri06@gmail.com',
  phone: '+6281234567890',
};

export const getProfile = async (): Promise<StudentProfile> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.PROFILE);
    return raw ? (JSON.parse(raw) as StudentProfile) : DEFAULT_PROFILE;
  } catch (e) {
    console.error('getProfile error:', e);
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = async (profile: StudentProfile): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('saveProfile error:', e);
    throw new Error('Gagal menyimpan profil');
  }
};

// ─── Settings ───────────────────────────────────────────────────────────────

export const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  notifications: true,
  language: 'id',
  autoBackup: false,
};

export const getSettings = async (): Promise<AppSettings> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    return raw ? (JSON.parse(raw) as AppSettings) : DEFAULT_SETTINGS;
  } catch (e) {
    console.error('getSettings error:', e);
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('saveSettings error:', e);
    throw new Error('Gagal menyimpan pengaturan');
  }
};

// ─── Misc ───────────────────────────────────────────────────────────────────

export const clearAllData = async (): Promise<void> => {
  await AsyncStorage.multiRemove([
    KEYS.COURSES,
    KEYS.PROFILE,
    KEYS.SETTINGS,
    KEYS.CACHE_TIMESTAMP,
  ]);
};

export const getCacheTimestamp = async (): Promise<number> => {
  const ts = await AsyncStorage.getItem(KEYS.CACHE_TIMESTAMP);
  return ts ? parseInt(ts, 10) : 0;
};
