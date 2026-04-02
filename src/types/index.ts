// Drill Types
export type DrillCategory = 'posture' | 'bow' | 'left-hand' | 'technique' | 'scales' | 'pieces';
export type DrillDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type DrillStatus = 'pending' | 'active' | 'completed' | 'skipped';

export interface Drill {
  id: string;
  name: string;
  category: DrillCategory;
  duration: number; // seconds
  description: string;
  instructions: string[];
  videoPath?: string;
  imagePath?: string;
  audioPath?: string;
  difficulty: DrillDifficulty;
  prerequisites?: string[];
}

export interface PracticeRoutine {
  id: string;
  name: string;
  level: DrillDifficulty;
  drills: Drill[];
  totalDuration: number;
  warmup: Drill[];
  main: Drill[];
  cooldown: Drill[];
}

// Lesson Types
export type LessonModule = 'foundation' | 'sound-production' | 'music-reading' | 'left-hand' | 'technique' | 'expression';

export interface Lesson {
  id: string;
  title: string;
  module: LessonModule;
  weekRange: string;
  duration: number; // minutes
  description: string;
  objectives: string[];
  content: LessonContent;
  quiz?: Quiz;
  relatedDrills: string[];
  prerequisites?: string[];
}

export interface LessonContent {
  sections: LessonSection[];
}

export interface LessonSection {
  title: string;
  type: 'text' | 'video' | 'audio' | 'checklist' | 'interactive';
  content: string;
  mediaPath?: string;
  checklist?: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Quiz {
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Progress Types
export interface UserProgress {
  userId: string;
  completedLessons: string[];
  completedDrills: CompletedDrill[];
  practiceLog: PracticeSession[];
  achievements: Achievement[];
  currentStreak: number;
  statistics: Statistics;
  preferences: UserPreferences;
}

export interface CompletedDrill {
  drillId: string;
  completedAt: Date;
  duration: number;
  skipped?: boolean;
}

export interface PracticeSession {
  id: string;
  date: Date;
  totalDuration: number;
  drillsCompleted: string[];
  notes?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  iconPath: string;
  unlockedAt?: Date;
  progress?: number;
  target?: number;
}

export interface Statistics {
  totalPracticeTime: number; // minutes
  averageSessionLength: number;
  favoriteTime: string;
  moduleProgress: Record<string, number>; // percentage
  drillCompletionCount: Record<string, number>;
}

export interface UserPreferences {
  defaultRoutine: string;
  soundEnabled: boolean;
  theme: 'light' | 'dark';
  volume: number;
  metronomeSound: string;
}

// Audio/Video Types
export interface AudioTrack {
  id: string;
  name: string;
  path: string;
  duration: number;
  type: 'reference' | 'metronome' | 'example' | 'piece';
}

export interface VideoContent {
  id: string;
  title: string;
  path: string;
  duration: number;
  thumbnailPath?: string;
  chapters?: VideoChapter[];
}

export interface VideoChapter {
  title: string;
  timestamp: number;
}

// Tool Types
export interface MetronomeSettings {
  bpm: number;
  beatsPerMeasure: number;
  accentFirst: boolean;
  isPlaying: boolean;
}

export interface TunerSettings {
  currentNote: string;
  frequency: number;
}
