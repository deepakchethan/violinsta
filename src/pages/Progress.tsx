import React, { useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { formatMinutes } from '../utils/timer';
import { achievements } from '../data/achievements';
import './Progress.css';

const Progress: React.FC = () => {
  const { progress, exportData, importData } = useProgress();
  const [showImport, setShowImport] = useState(false);

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      await importData(file);
      alert('Progress imported successfully!');
      setShowImport(false);
    } catch (error) {
      alert('Failed to import progress. Please check the file format.');
    }
  };

  const recentSessions = progress.practiceLog.slice(-10).reverse();

  const totalPracticeHours = Math.floor(progress.statistics.totalPracticeTime / 60);
  const totalPracticeMinutes = progress.statistics.totalPracticeTime % 60;

  const unlockedAchievements = progress.achievements.filter(a => a.unlockedAt);
  const lockedAchievements = achievements.filter(
    a => !progress.achievements.some(pa => pa.id === a.id)
  );

  return (
    <div className="progress-page">
      <div className="progress-hero">
        <h1>Your Progress</h1>
        <p>Track your practice journey and celebrate your achievements</p>
      </div>

      <div className="progress-container">
        {/* Stats Overview */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-value">{progress.currentStreak}</div>
            <div className="stat-label">Day Streak</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏱</div>
            <div className="stat-value">
              {totalPracticeHours}h {totalPracticeMinutes}m
            </div>
            <div className="stat-label">Total Practice Time</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-value">{progress.completedLessons.length}</div>
            <div className="stat-label">Lessons Completed</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">{progress.practiceLog.length}</div>
            <div className="stat-label">Practice Sessions</div>
          </div>
        </div>

        {/* Practice Log */}
        <div className="section-card">
          <h2>Recent Practice Sessions</h2>
          {recentSessions.length === 0 ? (
            <p className="empty-state">No practice sessions yet. Start practicing to see your history!</p>
          ) : (
            <div className="sessions-list">
              {recentSessions.map((session) => (
                <div key={session.id} className="session-item">
                  <div className="session-date">
                    {new Date(session.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="session-details">
                    <span className="session-duration">
                      ⏱ {session.totalDuration} minutes
                    </span>
                    <span className="session-drills">
                      {session.drillsCompleted.length} drills completed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievements */}
        <div className="section-card">
          <h2>Achievements</h2>
          <p className="section-subtitle">
            {unlockedAchievements.length} of {achievements.length} unlocked
          </p>

          <div className="achievements-section">
            <h3>Unlocked</h3>
            {unlockedAchievements.length === 0 ? (
              <p className="empty-state">Complete your first practice to unlock achievements!</p>
            ) : (
              <div className="achievements-grid">
                {unlockedAchievements.map((achievement) => (
                  <div key={achievement.id} className="achievement-badge unlocked">
                    <div className="badge-icon">🏆</div>
                    <div className="badge-name">{achievement.name}</div>
                    <div className="badge-description">{achievement.description}</div>
                    {achievement.unlockedAt && (
                      <div className="badge-date">
                        {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="achievements-section">
            <h3>Locked</h3>
            <div className="achievements-grid">
              {lockedAchievements.map((achievement) => (
                <div key={achievement.id} className="achievement-badge locked">
                  <div className="badge-icon">🔒</div>
                  <div className="badge-name">{achievement.name}</div>
                  <div className="badge-description">{achievement.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="section-card">
          <h2>Data Management</h2>
          <p className="section-subtitle">Export or import your progress data</p>

          <div className="data-actions">
            <button className="btn btn-primary" onClick={exportData}>
              📥 Export Progress
            </button>

            {!showImport ? (
              <button className="btn btn-secondary" onClick={() => setShowImport(true)}>
                📤 Import Progress
              </button>
            ) : (
              <div className="import-controls">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="file-input"
                />
                <button
                  className="btn btn-tertiary"
                  onClick={() => setShowImport(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
