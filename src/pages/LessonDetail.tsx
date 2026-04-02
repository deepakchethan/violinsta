import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { useProgress } from '../hooks/useProgress';
import './LessonDetail.css';

const LessonDetail: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { progress, completeLesson } = useProgress();
  const [checklistStates, setChecklistStates] = useState<Record<string, boolean>>({});

  const lesson = lessons.find(l => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="lesson-detail-page">
        <div className="error-message">
          <h2>Lesson not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/lessons')}>
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedLessons.includes(lesson.id);

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      completeLesson(lesson.id);
    }
    navigate('/lessons');
  };

  const toggleChecklistItem = (itemId: string) => {
    setChecklistStates(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  return (
    <div className="lesson-detail-page">
      <div className="lesson-detail-header">
        <button className="back-button" onClick={() => navigate('/lessons')}>
          ← Back to Lessons
        </button>

        <div className="lesson-detail-title">
          <span className="lesson-week">{lesson.weekRange}</span>
          <h1>{lesson.title}</h1>
          <p className="lesson-description">{lesson.description}</p>

          <div className="lesson-meta-info">
            <span className="meta-item">⏱ {lesson.duration} minutes</span>
            <span className="meta-item">📚 {lesson.objectives.length} objectives</span>
            {isCompleted && <span className="meta-item completed">✓ Completed</span>}
          </div>
        </div>
      </div>

      <div className="lesson-content">
        <div className="objectives-section">
          <h2>Learning Objectives</h2>
          <ul className="objectives-list">
            {lesson.objectives.map((objective, index) => (
              <li key={index}>{objective}</li>
            ))}
          </ul>
        </div>

        {lesson.content.sections.map((section, index) => (
          <div key={index} className="content-section">
            <h2>{section.title}</h2>

            {section.type === 'text' && (
              <p className="section-text">{section.content}</p>
            )}

            {section.type === 'video' && (
              <div className="media-container">
                <div className="video-placeholder">
                  <p>🎥 Video: {section.content}</p>
                  <p className="media-path">{section.mediaPath}</p>
                </div>
              </div>
            )}

            {section.type === 'audio' && (
              <div className="media-container">
                <div className="audio-placeholder">
                  <p>🔊 Audio: {section.content}</p>
                  <p className="media-path">{section.mediaPath}</p>
                </div>
              </div>
            )}

            {section.type === 'checklist' && section.checklist && (
              <div className="checklist-container">
                <p className="section-text">{section.content}</p>
                <ul className="checklist">
                  {section.checklist.map(item => (
                    <li key={item.id} className="checklist-item">
                      <label>
                        <input
                          type="checkbox"
                          checked={checklistStates[item.id] || false}
                          onChange={() => toggleChecklistItem(item.id)}
                        />
                        <span>{item.text}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}

        <div className="related-drills-section">
          <h2>Related Practice Drills</h2>
          <p>Apply what you learned with these focused practice drills:</p>
          <div className="drill-tags">
            {lesson.relatedDrills.map(drillId => (
              <span key={drillId} className="drill-tag">{drillId}</span>
            ))}
          </div>
        </div>

        <div className="lesson-actions">
          <button className="btn btn-primary btn-large" onClick={handleCompleteLesson}>
            {isCompleted ? 'Return to Lessons' : 'Mark as Complete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonDetail;
