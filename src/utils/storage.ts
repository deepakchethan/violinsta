import { UserProgress } from '../types';

const STORAGE_KEY = 'violinista-progress';

export const getProgressFromStorage = (): UserProgress | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;

    const parsed = JSON.parse(data);

    // Convert date strings back to Date objects
    parsed.completedDrills = parsed.completedDrills.map((drill: any) => ({
      ...drill,
      completedAt: new Date(drill.completedAt),
    }));

    parsed.practiceLog = parsed.practiceLog.map((session: any) => ({
      ...session,
      date: new Date(session.date),
    }));

    parsed.achievements = parsed.achievements.map((achievement: any) => ({
      ...achievement,
      unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
    }));

    return parsed;
  } catch (error) {
    console.error('Error loading progress from storage:', error);
    return null;
  }
};

export const saveProgressToStorage = (progress: UserProgress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress to storage:', error);
  }
};

export const initializeProgress = (): UserProgress => {
  return {
    userId: generateUUID(),
    completedLessons: [],
    completedDrills: [],
    practiceLog: [],
    achievements: [],
    currentStreak: 0,
    statistics: {
      totalPracticeTime: 0,
      averageSessionLength: 0,
      favoriteTime: 'morning',
      moduleProgress: {},
      drillCompletionCount: {},
    },
    preferences: {
      defaultRoutine: 'routine-beginner',
      soundEnabled: true,
      theme: 'light',
      volume: 0.7,
      metronomeSound: 'click',
    },
  };
};

export const exportProgress = (progress: UserProgress): void => {
  const dataStr = JSON.stringify(progress, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });

  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `violinista-progress-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importProgress = (file: File): Promise<UserProgress> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const progress = JSON.parse(content);

        // Validate basic structure
        if (!progress.userId || !Array.isArray(progress.practiceLog)) {
          throw new Error('Invalid progress file format');
        }

        // Convert date strings back to Date objects
        progress.completedDrills = progress.completedDrills.map((drill: any) => ({
          ...drill,
          completedAt: new Date(drill.completedAt),
        }));

        progress.practiceLog = progress.practiceLog.map((session: any) => ({
          ...session,
          date: new Date(session.date),
        }));

        progress.achievements = progress.achievements.map((achievement: any) => ({
          ...achievement,
          unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
        }));

        resolve(progress);
      } catch (error) {
        reject(new Error('Failed to parse progress file'));
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const clearProgress = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};
