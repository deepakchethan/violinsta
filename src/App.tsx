import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DailyPractice from './pages/DailyPractice';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Progress from './pages/Progress';
import Tools from './pages/Tools';
import './App.css';

const App: React.FC = () => {
  return (
    <ProgressProvider>
      <Router>
        <div className="app">
          <Header />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<DailyPractice />} />
              <Route path="/lessons" element={<Lessons />} />
              <Route path="/lesson/:lessonId" element={<LessonDetail />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="/tools" element={<Tools />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ProgressProvider>
  );
};

export default App;
