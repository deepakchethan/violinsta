import React, { useState } from 'react';
import Metronome from '../components/tools/Metronome';
import Tuner from '../components/tools/Tuner';
import FingerboardMap from '../components/tools/FingerboardMap';
import './Tools.css';

type ActiveTool = 'metronome' | 'tuner' | 'fingerboard';

const Tools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ActiveTool>('metronome');

  return (
    <div className="tools-page">
      <div className="tools-hero">
        <h1>Practice Tools</h1>
        <p>Essential tools to enhance your practice sessions</p>
      </div>

      <div className="tools-container">
        <div className="tool-selector">
          <button
            className={`tool-tab ${activeTool === 'metronome' ? 'active' : ''}`}
            onClick={() => setActiveTool('metronome')}
          >
            <span className="tool-icon">⏱</span>
            Metronome
          </button>
          <button
            className={`tool-tab ${activeTool === 'tuner' ? 'active' : ''}`}
            onClick={() => setActiveTool('tuner')}
          >
            <span className="tool-icon">🎵</span>
            Tuner
          </button>
          <button
            className={`tool-tab ${activeTool === 'fingerboard' ? 'active' : ''}`}
            onClick={() => setActiveTool('fingerboard')}
          >
            <span className="tool-icon">🎻</span>
            Fingerboard
          </button>
        </div>

        <div className="tool-content">
          {activeTool === 'metronome' && <Metronome />}
          {activeTool === 'tuner' && <Tuner />}
          {activeTool === 'fingerboard' && <FingerboardMap />}
        </div>
      </div>
    </div>
  );
};

export default Tools;
