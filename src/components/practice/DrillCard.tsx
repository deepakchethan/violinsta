import React from 'react';
import { Drill } from '../../types';
import './DrillCard.css';

interface DrillCardProps {
  drill: Drill;
  status: 'pending' | 'active' | 'completed' | 'skipped';
  onStart: () => void;
  onSkip: () => void;
}

const DrillCard: React.FC<DrillCardProps> = ({ drill, status, onStart, onSkip }) => {
  const minutes = Math.floor(drill.duration / 60);
  const statusEmoji = status === 'completed' ? '✓' :
                     status === 'active' ? '▶' :
                     status === 'skipped' ? '⊘' : '○';

  return (
    <div className={`drill-card ${status}`}>
      <div className="drill-header">
        <span className="drill-category">{drill.category}</span>
        <span className="drill-status">{statusEmoji}</span>
      </div>
      <h3 className="drill-title">{drill.name}</h3>
      <p className="drill-description">{drill.description}</p>
      <div className="drill-duration">
        {minutes} minute{minutes !== 1 ? 's' : ''}
      </div>
      <div className="drill-difficulty">
        <span className={`difficulty-badge ${drill.difficulty}`}>
          {drill.difficulty}
        </span>
      </div>
      <div className="drill-actions">
        <button className="btn btn-primary" onClick={onStart}>
          {status === 'completed' ? 'Practice Again' : 'Start Drill'}
        </button>
        {status !== 'completed' && status !== 'skipped' && (
          <button className="btn btn-secondary" onClick={onSkip}>Skip</button>
        )}
      </div>
    </div>
  );
};

export default DrillCard;
