import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { UserProgress, CompletedDrill, PracticeSession, Achievement } from '../types';
import {
  getProgressFromStorage,
  saveProgressToStorage,
  initializeProgress
} from '../utils/storage';
import { achievements as allAchievements } from '../data/achievements';

interface ProgressContextType {
  progress: UserProgress;
  completeDrill: (drillId: string, duration: number, skipped?: boolean) => void;
  completeLesson: (lessonId: string) => void;
  addPracticeSession: (session: Omit<PracticeSession, 'id'>) => void;
  unlockAchievement: (achievementId: string) => void;
  updatePreferences: (preferences: Partial<UserProgress['preferences']>) => void;
  exportData: () => void;
  importData: (file: File) => Promise<void>;
  clearData: () => void;
}

export const ProgressContext = createContext<ProgressContextType | null>(null);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const stored = getProgressFromStorage();
    return stored || initializeProgress();
  });

  useEffect(() => {
    saveProgressToStorage(progress);
  }, [progress]);

  const completeDrill = (drillId: string, duration: number, skipped: boolean = false) => {
    setProgress((prev) => {
      const completedDrill: CompletedDrill = {
        drillId,
        completedAt: new Date(),
        duration,
        skipped,
      };

      const newCompletedDrills = [...prev.completedDrills, completedDrill];

      // Update drill completion count
      const drillCount = { ...prev.statistics.drillCompletionCount };
      drillCount[drillId] = (drillCount[drillId] || 0) + 1;

      return {
        ...prev,
        completedDrills: newCompletedDrills,
        statistics: {
          ...prev.statistics,
          drillCompletionCount: drillCount,
        },
      };
    });
  };

  const completeLesson = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;

      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  };

  const addPracticeSession = (session: Omit<PracticeSession, 'id'>) => {
    setProgress((prev) => {
      const newSession: PracticeSession = {
        ...session,
        id: `session-${Date.now()}`,
      };

      const newLog = [...prev.practiceLog, newSession];

      // Update statistics
      const totalTime = prev.statistics.totalPracticeTime + session.totalDuration;
      const avgLength = newLog.length > 0
        ? Math.round(totalTime / newLog.length)
        : 0;

      // Update streak
      const today = new Date().toDateString();
      const lastSession = prev.practiceLog[prev.practiceLog.length - 1];
      const lastSessionDate = lastSession ? new Date(lastSession.date).toDateString() : '';

      let newStreak = prev.currentStreak;
      if (lastSessionDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastSessionDate === yesterday.toDateString()) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        practiceLog: newLog,
        currentStreak: newStreak,
        statistics: {
          ...prev.statistics,
          totalPracticeTime: totalTime,
          averageSessionLength: avgLength,
        },
      };
    });

    // Check for achievements
    checkAchievements();
  };

  const unlockAchievement = (achievementId: string) => {
    setProgress((prev) => {
      const alreadyUnlocked = prev.achievements.some((a) => a.id === achievementId);
      if (alreadyUnlocked) return prev;

      const achievement = allAchievements.find((a) => a.id === achievementId);
      if (!achievement) return prev;

      const unlockedAchievement: Achievement = {
        ...achievement,
        unlockedAt: new Date(),
      };

      return {
        ...prev,
        achievements: [...prev.achievements, unlockedAchievement],
      };
    });
  };

  const checkAchievements = () => {
    // Check First Steps
    if (progress.practiceLog.length === 1) {
      unlockAchievement('achievement-1');
    }

    // Check Week Warrior
    if (progress.currentStreak === 7) {
      unlockAchievement('achievement-2');
    }

    // Check 30-day streak
    if (progress.currentStreak === 30) {
      unlockAchievement('achievement-3');
    }

    // Check practice time milestones
    const totalMinutes = progress.statistics.totalPracticeTime;
    if (totalMinutes >= 600 && !progress.achievements.some(a => a.id === 'achievement-9')) {
      unlockAchievement('achievement-9');
    }
    if (totalMinutes >= 1500 && !progress.achievements.some(a => a.id === 'achievement-10')) {
      unlockAchievement('achievement-10');
    }
    if (totalMinutes >= 3000 && !progress.achievements.some(a => a.id === 'achievement-11')) {
      unlockAchievement('achievement-11');
    }
    if (totalMinutes >= 6000 && !progress.achievements.some(a => a.id === 'achievement-12')) {
      unlockAchievement('achievement-12');
    }
  };

  const updatePreferences = (preferences: Partial<UserProgress['preferences']>) => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        ...preferences,
      },
    }));
  };

  const exportData = () => {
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

  const importData = async (file: File) => {
    try {
      const text = await file.text();
      const imported = JSON.parse(text);

      // Convert date strings to Date objects
      imported.completedDrills = imported.completedDrills.map((drill: any) => ({
        ...drill,
        completedAt: new Date(drill.completedAt),
      }));

      imported.practiceLog = imported.practiceLog.map((session: any) => ({
        ...session,
        date: new Date(session.date),
      }));

      imported.achievements = imported.achievements.map((achievement: any) => ({
        ...achievement,
        unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
      }));

      setProgress(imported);
    } catch (error) {
      console.error('Failed to import data:', error);
      throw error;
    }
  };

  const clearData = () => {
    setProgress(initializeProgress());
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        completeDrill,
        completeLesson,
        addPracticeSession,
        unlockAchievement,
        updatePreferences,
        exportData,
        importData,
        clearData,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};
