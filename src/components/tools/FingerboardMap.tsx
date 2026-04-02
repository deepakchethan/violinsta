import React, { useState } from 'react';
import { useAudio } from '../../hooks/useAudio';
import { STRING_FREQUENCIES } from '../../utils/audio';
import './FingerboardMap.css';

interface Note {
  name: string;
  finger: number;
  frequency: number;
}

const FingerboardMap: React.FC = () => {
  const { playReferenceTone } = useAudio();
  const [showTapeGuides, setShowTapeGuides] = useState(true);

  // First position notes for each string
  const fingerboard: Record<string, Note[]> = {
    E: [
      { name: 'E', finger: 0, frequency: STRING_FREQUENCIES.E },
      { name: 'F', finger: 1, frequency: 698.46 },
      { name: 'F#', finger: 2, frequency: 739.99 },
      { name: 'G', finger: 2, frequency: 783.99 },
      { name: 'G#', finger: 3, frequency: 830.61 },
      { name: 'A', finger: 4, frequency: 880.00 },
    ],
    A: [
      { name: 'A', finger: 0, frequency: STRING_FREQUENCIES.A },
      { name: 'B', finger: 1, frequency: 493.88 },
      { name: 'C', finger: 2, frequency: 523.25 },
      { name: 'C#', finger: 3, frequency: 554.37 },
      { name: 'D', finger: 4, frequency: 587.33 },
    ],
    D: [
      { name: 'D', finger: 0, frequency: STRING_FREQUENCIES.D },
      { name: 'E', finger: 1, frequency: 329.63 },
      { name: 'F', finger: 2, frequency: 349.23 },
      { name: 'F#', finger: 3, frequency: 369.99 },
      { name: 'G', finger: 4, frequency: 392.00 },
    ],
    G: [
      { name: 'G', finger: 0, frequency: STRING_FREQUENCIES.G },
      { name: 'A', finger: 1, frequency: 220.00 },
      { name: 'Bb', finger: 2, frequency: 233.08 },
      { name: 'B', finger: 2, frequency: 246.94 },
      { name: 'C', finger: 3, frequency: 261.63 },
      { name: 'C#', finger: 4, frequency: 277.18 },
    ],
  };

  const strings = ['E', 'A', 'D', 'G'];

  return (
    <div className="fingerboard-tool">
      <div className="tool-card">
        <h2>Fingerboard Map</h2>
        <p className="tool-description">First position note reference - click to hear each note</p>

        <div className="fingerboard-controls">
          <label>
            <input
              type="checkbox"
              checked={showTapeGuides}
              onChange={(e) => setShowTapeGuides(e.target.checked)}
            />
            <span>Show tape guide markers</span>
          </label>
        </div>

        <div className="fingerboard-container">
          <div className="fingerboard">
            <div className="finger-labels">
              <div className="finger-label">Open</div>
              <div className="finger-label">1</div>
              <div className="finger-label">2</div>
              <div className="finger-label">3</div>
              <div className="finger-label">4</div>
            </div>

            {strings.map((stringName) => (
              <div key={stringName} className="string-row">
                <div className="string-label">{stringName}</div>
                <div className="notes-row">
                  {fingerboard[stringName].slice(0, 5).map((note, index) => (
                    <button
                      key={index}
                      className={`note-button ${showTapeGuides && (note.finger === 1 || note.finger === 3) ? 'tape-guide' : ''}`}
                      onClick={() => playReferenceTone(note.frequency, 1500)}
                      title={`${note.name} - Finger ${note.finger}`}
                    >
                      <div className="note-name">{note.name}</div>
                      <div className="note-finger">
                        {note.finger === 0 ? 'Open' : note.finger}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fingerboard-legend">
          <h3>Finger Numbers</h3>
          <ul>
            <li><strong>0 (Open):</strong> No finger - play open string</li>
            <li><strong>1 (Index):</strong> First finger - typically with tape guide</li>
            <li><strong>2 (Middle):</strong> Second finger</li>
            <li><strong>3 (Ring):</strong> Third finger - typically with tape guide</li>
            <li><strong>4 (Pinky):</strong> Fourth finger</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FingerboardMap;
