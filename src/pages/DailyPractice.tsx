import React, { useState, useEffect } from 'react';
import { drills, routines } from '../data/drills';
import { useProgress } from '../hooks/useProgress';
import DrillCard from '../components/practice/DrillCard';
import DrillTimer from '../components/practice/DrillTimer';
import ProgressBar from '../components/common/ProgressBar';
import './DailyPractice.css';

type DrillStatus = 'pending' | 'active' | 'completed' | 'skipped';

const DailyPractice: React.FC = () => {
  const { progress, completeDrill, addPracticeSession } = useProgress();
  const [selectedRoutine, setSelectedRoutine] = useState(routines[0]);
  const [drillStatuses, setDrillStatuses] = useState<Map<string, DrillStatus>>(new Map());
  const [activeDrill, setActiveDrill] = useState<string | null>(null);
  const [sessionStartTime] = useState(Date.now());

  // Initialize drill statuses
  useEffect(() => {
    const statusMap = new Map<string, DrillStatus>();
    selectedRoutine.drills.forEach(drill => {
      statusMap.set(drill.id, 'pending');
    });
    setDrillStatuses(statusMap);
  }, [selectedRoutine]);

  const handleStartDrill = (drillId: string) => {
    setActiveDrill(drillId);
    setDrillStatuses(prev => {
      const newMap = new Map(prev);
      newMap.set(drillId, 'active');
      return newMap;
    });
  };

  const handleCompleteDrill = (drillId: string) => {
    const drill = selectedRoutine.drills.find(d => d.id === drillId);
    if (!drill) return;

    completeDrill(drillId, drill.duration / 60);
    setDrillStatuses(prev => {
      const newMap = new Map(prev);
      newMap.set(drillId, 'completed');
      return newMap;
    });
    setActiveDrill(null);

    // Check if all drills are completed
    const allCompleted = Array.from(drillStatuses.entries()).every(
      ([id, status]) => id === drillId || status === 'completed' || status === 'skipped'
    );

    if (allCompleted) {
      handleSessionComplete();
    }
  };

  const handleSkipDrill = (drillId: string) => {
    const drill = selectedRoutine.drills.find(d => d.id === drillId);
    if (!drill) return;

    completeDrill(drillId, 0, true);
    setDrillStatuses(prev => {
      const newMap = new Map(prev);
      newMap.set(drillId, 'skipped');
      return newMap;
    });
  };

  const handleCloseDrill = () => {
    if (activeDrill) {
      setDrillStatuses(prev => {
        const newMap = new Map(prev);
        newMap.set(activeDrill, 'pending');
        return newMap;
      });
      setActiveDrill(null);
    }
  };

  const handleSessionComplete = () => {
    const sessionDuration = Math.round((Date.now() - sessionStartTime) / 1000 / 60);
    const completedDrillIds = Array.from(drillStatuses.entries())
      .filter(([_, status]) => status === 'completed')
      .map(([id]) => id);

    addPracticeSession({
      date: new Date(),
      totalDuration: sessionDuration,
      drillsCompleted: completedDrillIds,
    });
  };

  const handleStartRoutine = () => {
    const firstPending = selectedRoutine.drills.find(drill =>
      drillStatuses.get(drill.id) === 'pending'
    );
    if (firstPending) {
      handleStartDrill(firstPending.id);
    }
  };

  const completedCount = Array.from(drillStatuses.values()).filter(s => s === 'completed').length;
  const totalCount = selectedRoutine.drills.length;

  const activeDrillData = activeDrill ? selectedRoutine.drills.find(d => d.id === activeDrill) : null;

  return (
    <div className="daily-practice-page">
      <section className="hero">
        <h1>
          Your Daily Practice
          <span>Building mastery, one drill at a time</span>
        </h1>
        <p>Complete today's focused drills to develop proper technique and build consistent practice habits</p>

        <div className="routine-selector">
          <label htmlFor="routine">Practice Routine:</label>
          <select
            id="routine"
            value={selectedRoutine.id}
            onChange={(e) => {
              const routine = routines.find(r => r.id === e.target.value);
              if (routine) setSelectedRoutine(routine);
            }}
          >
            {routines.map(routine => (
              <option key={routine.id} value={routine.id}>
                {routine.name} ({Math.round(routine.totalDuration / 60)} min)
              </option>
            ))}
          </select>
        </div>

        <button className="cta-button" onClick={handleStartRoutine}>
          <span>▶</span>
          Begin Practice Session
        </button>
      </section>

      <section className="practice-section">
        <div className="section-header">
          <h2>Today's Drills</h2>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{progress.currentStreak}</span>
              <span className="stat-label">Day Streak</span>
            </div>
            <div className="stat">
              <span className="stat-value">{progress.practiceLog.length}</span>
              <span className="stat-label">Total Sessions</span>
            </div>
          </div>
        </div>

        <div className="drill-grid">
          {selectedRoutine.drills.map((drill, index) => (
            <div
              key={drill.id}
              style={{
                opacity: 0,
                animation: `cardAppear 0.6s ${0.5 + index * 0.1}s forwards`
              }}
            >
              <DrillCard
                drill={drill}
                status={drillStatuses.get(drill.id) || 'pending'}
                onStart={() => handleStartDrill(drill.id)}
                onSkip={() => handleSkipDrill(drill.id)}
              />
            </div>
          ))}
        </div>

        <ProgressBar
          current={completedCount}
          total={totalCount}
          label="Today's Progress"
        />
      </section>

      {activeDrillData && (
        <DrillTimer
          drill={activeDrillData}
          onComplete={() => handleCompleteDrill(activeDrillData.id)}
          onClose={handleCloseDrill}
        />
      )}
    </div>
  );
};

export default DailyPractice;
