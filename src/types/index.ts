// src/types/index.ts

export interface Course {
  id: string;
  name: string;
  code: string;
  credits: number;
  lecturer: string;
  notes: string;
  semester?: number;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile {
  nim: string;
  name: string;
  semester: number;
  major: string;
  email: string;
  phone: string;
}

export interface AppSettings {
  darkMode: boolean;
  notifications: boolean;
  language: string;
  autoBackup: boolean;
}

export interface AppState {
  courses: Course[];
  profile: StudentProfile;
  settings: AppSettings;
  isLoading: boolean;
  error: string | null;
}

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  CourseDetail: { courseId: string };
  AddCourse: undefined;
  EditCourse: { courseId: string };
};

export type BottomTabParamList = {
  Home: { selectedCourse?: string } | undefined;
  'Mata Kuliah': undefined;
  Profil: undefined;
  Pengaturan: undefined;
};
