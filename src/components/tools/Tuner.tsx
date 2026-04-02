import React from 'react';
import { useAudio } from '../../hooks/useAudio';
import { STRING_FREQUENCIES } from '../../utils/audio';
import './Tuner.css';

const Tuner: React.FC = () => {
  const { playReferenceTone, isPlaying } = useAudio();

  const strings = [
    { name: 'G', frequency: STRING_FREQUENCIES.G, color: '#8B4513' },
    { name: 'D', frequency: STRING_FREQUENCIES.D, color: '#CD853F' },
    { name: 'A', frequency: STRING_FREQUENCIES.A, color: '#DEB887' },
    { name: 'E', frequency: STRING_FREQUENCIES.E, color: '#F5DEB3' },
  ];

  return (
    <div className="tuner-tool">
      <div className="tool-card">
        <h2>Reference Tuner</h2>
        <p className="tool-description">Play reference pitches for each string</p>

        <div className="strings-grid">
          {strings.map((string) => (
            <button
              key={string.name}
              className="string-button"
              style={{
                background: `linear-gradient(135deg, ${string.color}, ${string.color}dd)`,
              }}
              onClick={() => playReferenceTone(string.frequency, 2000)}
              disabled={isPlaying}
            >
              <div className="string-name">{string.name}</div>
              <div className="string-frequency">{string.frequency.toFixed(2)} Hz</div>
              <div className="string-label">String</div>
            </button>
          ))}
        </div>

        <div className="tuning-tips">
          <h3>Tuning Tips</h3>
          <ul>
            <li>Start with the A string (440 Hz) as your reference</li>
            <li>Tune in fifths: A → D → G and A → E</li>
            <li>Listen for beats - when in tune, the sound is smooth</li>
            <li>Fine-tune using the pegs, then adjust with fine tuners</li>
            <li>Check tuning regularly - temperature affects pitch</li>
          </ul>
        </div>

        <div className="additional-controls">
          <button
            className="btn btn-primary"
            onClick={() => {
              strings.forEach((string, index) => {
                setTimeout(() => {
                  playReferenceTone(string.frequency, 1500);
                }, index * 2000);
              });
            }}
            disabled={isPlaying}
          >
            Play All Strings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tuner;
