import React, { useEffect } from 'react';
import { Drill } from '../../types';
import { formatTime } from '../../utils/timer';
import { useTimer } from '../../hooks/useTimer';
import { useAudio } from '../../hooks/useAudio';
import './DrillTimer.css';

interface DrillTimerProps {
  drill: Drill;
  onComplete: () => void;
  onClose: () => void;
}

const DrillTimer: React.FC<DrillTimerProps> = ({ drill, onComplete, onClose }) => {
  const { seconds, isRunning, isPaused, start, pause, resume, stop } = useTimer(drill.duration);
  const { playCompletionSound } = useAudio();

  useEffect(() => {
    start();
  }, []);

  useEffect(() => {
    if (isRunning && seconds === 0) {
      playCompletionSound();
      setTimeout(onComplete, 500);
    }
  }, [seconds, isRunning, onComplete, playCompletionSound]);

  const handleTogglePause = () => {
    if (isPaused) {
      resume();
    } else {
      pause();
    }
  };

  const handleComplete = () => {
    stop();
    onComplete();
  };

  const progress = seconds / drill.duration;
  const circumference = 2 * Math.PI * 130;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="timer-modal active">
      <div className="timer-content">
        <h3 className="timer-drill-name">{drill.name}</h3>
        <p className="timer-category">{drill.category}</p>

        <div className="timer-display">
          <svg width="280" height="280" className="timer-circle">
            <circle
              className="timer-circle-bg"
              cx="140"
              cy="140"
              r="130"
              fill="none"
              stroke="var(--cream)"
              strokeWidth="12"
            />
            <circle
              className="timer-circle-progress"
              cx="140"
              cy="140"
              r="130"
              fill="none"
              stroke="var(--burgundy)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 140 140)"
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <div className="timer-time">{formatTime(seconds)}</div>
        </div>

        <div className="timer-instructions">
          <h4>Instructions:</h4>
          <ul>
            {drill.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ul>
        </div>

        <div className="timer-controls">
          <button className="btn btn-secondary" onClick={handleTogglePause}>
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          <button className="btn btn-primary" onClick={handleComplete}>
            Complete
          </button>
          <button className="btn btn-tertiary" onClick={onClose}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
};

export default DrillTimer;
