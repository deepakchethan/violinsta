import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../../hooks/useAudio';
import './Metronome.css';

const Metronome: React.FC = () => {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatsPerMeasure, setBeatsPerMeasure] = useState(4);
  const [currentBeat, setCurrentBeat] = useState(0);
  const { playMetronomeClick } = useAudio();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      const interval = (60 / bpm) * 1000;
      intervalRef.current = window.setInterval(() => {
        setCurrentBeat(prev => {
          const nextBeat = (prev + 1) % beatsPerMeasure;
          playMetronomeClick(nextBeat === 0);
          return nextBeat;
        });
      }, interval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setCurrentBeat(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, bpm, beatsPerMeasure, playMetronomeClick]);

  const handleTapTempo = () => {
    // Simplified tap tempo - in a real implementation, you'd track multiple taps
    alert('Tap tempo: Click multiple times to set tempo (not fully implemented in this demo)');
  };

  return (
    <div className="metronome-tool">
      <div className="tool-card">
        <h2>Metronome</h2>
        <p className="tool-description">Keep steady time while practicing</p>

        <div className="metronome-display">
          <div className="bpm-value">{bpm}</div>
          <div className="bpm-label">BPM</div>
        </div>

        <div className="beats-indicator">
          {Array.from({ length: beatsPerMeasure }).map((_, index) => (
            <div
              key={index}
              className={`beat-dot ${index === currentBeat && isPlaying ? 'active' : ''} ${
                index === 0 ? 'accent' : ''
              }`}
            />
          ))}
        </div>

        <div className="control-group">
          <label htmlFor="bpm">Tempo</label>
          <div className="bpm-controls">
            <button className="btn-small" onClick={() => setBpm(Math.max(40, bpm - 5))}>
              −5
            </button>
            <input
              id="bpm"
              type="range"
              min="40"
              max="208"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="bpm-slider"
            />
            <button className="btn-small" onClick={() => setBpm(Math.min(208, bpm + 5))}>
              +5
            </button>
          </div>
        </div>

        <div className="control-group">
          <label htmlFor="beats">Time Signature</label>
          <select
            id="beats"
            value={beatsPerMeasure}
            onChange={(e) => setBeatsPerMeasure(Number(e.target.value))}
            className="time-signature-select"
          >
            <option value={2}>2/4</option>
            <option value={3}>3/4</option>
            <option value={4}>4/4</option>
            <option value={6}>6/8</option>
          </select>
        </div>

        <div className="metronome-actions">
          <button
            className={`btn ${isPlaying ? 'btn-secondary' : 'btn-primary'} btn-large`}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '⏸ Stop' : '▶ Start'}
          </button>
          <button className="btn btn-tertiary" onClick={handleTapTempo}>
            Tap Tempo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Metronome;
