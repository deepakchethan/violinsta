import React from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { useProgress } from '../hooks/useProgress';
import './Lessons.css';

const Lessons: React.FC = () => {
  const { progress } = useProgress();

  const moduleNames = {
    foundation: 'Foundation',
    'sound-production': 'Sound Production',
    'music-reading': 'Music Reading',
    'left-hand': 'Left Hand Development',
    technique: 'Technique Building',
    expression: 'Musical Expression',
  };

  const groupedLessons = lessons.reduce((acc, lesson) => {
    if (!acc[lesson.module]) {
      acc[lesson.module] = [];
    }
    acc[lesson.module].push(lesson);
    return acc;
  }, {} as Record<string, typeof lessons>);

  const isLessonCompleted = (lessonId: string) =>
    progress.completedLessons.includes(lessonId);

  return (
    <div className="lessons-page">
      <section className="hero">
        <h1>Learning Path</h1>
        <p>Structured lessons to guide your violin journey from beginner to musician</p>
      </section>

      <div className="lessons-container">
        {Object.entries(groupedLessons).map(([module, moduleLessons]) => (
          <section key={module} className="module-section">
            <div className="module-header">
              <h2>{moduleNames[module as keyof typeof moduleNames]}</h2>
              <span className="module-count">
                {moduleLessons.filter(l => isLessonCompleted(l.id)).length} / {moduleLessons.length} completed
              </span>
            </div>

            <div className="lessons-grid">
              {moduleLessons.map((lesson, index) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className="lesson-card"
                  style={{
                    opacity: 0,
                    animation: `cardAppear 0.6s ${0.3 + index * 0.1}s forwards`
                  }}
                >
                  {isLessonCompleted(lesson.id) && (
                    <div className="completed-badge">✓</div>
                  )}

                  <div className="lesson-week">{lesson.weekRange}</div>
                  <h3 className="lesson-title">{lesson.title}</h3>
                  <p className="lesson-description">{lesson.description}</p>

                  <div className="lesson-meta">
                    <span className="lesson-duration">⏱ {lesson.duration} min</span>
                    <span className="lesson-objectives">
                      {lesson.objectives.length} objectives
                    </span>
                  </div>

                  <button className="btn btn-primary">
                    {isLessonCompleted(lesson.id) ? 'Review Lesson' : 'Start Lesson'}
                  </button>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Lessons;
