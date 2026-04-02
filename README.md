# Violinista 🎻

A comprehensive static web application for learning violin from scratch. Built with React, TypeScript, and Vite, featuring structured learning modules, daily practice drills with timers, progress tracking, and practice tools.

![Violinista](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-purple)

## ✨ Features

### 🎯 Daily Practice System
- **Timed Drills**: Fixed-duration practice drills with countdown timers
- **Auto-advance**: Seamlessly move through your daily routine
- **Multiple Routines**: Beginner, Intermediate, and Advanced practice sessions
- **Progress Tracking**: Visual progress bars and completion status

### 📚 Learning Modules
- **Structured Curriculum**: 6 comprehensive lessons covering fundamentals
- **Module-based Learning**: Foundation, Sound Production, Left Hand Development, and more
- **Interactive Content**: Video tutorials, audio examples, and self-assessment checklists
- **Prerequisites**: Logical learning progression

### 📊 Progress Tracking
- **Practice Streak**: Track consecutive practice days
- **Session History**: Complete log of all practice sessions
- **Statistics**: Total practice time, session count, lessons completed
- **Export/Import**: Backup and restore your progress data

### 🎖️ Achievement System
- **15 Achievements**: Unlock badges for milestones and dedication
- **Practice Milestones**: Rewards for 10, 25, 50, and 100 hours of practice
- **Streak Achievements**: Recognition for consistency

### 🛠️ Practice Tools
- **Metronome**: Adjustable tempo (40-208 BPM) with customizable time signatures
- **Reference Tuner**: Play reference pitches for all four strings
- **Fingerboard Map**: Visual first position note reference with audio playback

## 🎨 Design

Violinista features a distinctive aesthetic direction called **"Sheet Music Meets Modern Learning"**:

- **Typography**: Playfair Display (classical elegance) paired with DM Sans (modern clarity)
- **Color Palette**: Rich burgundy/wine red, cream/ivory, gold accents, deep charcoal
- **Musical Elements**: Staff lines as decorative background, rhythmic animations
- **Motion**: Staggered card reveals timed like musical notes appearing on a staff
- **No Generic AI Aesthetics**: Every design choice is intentional and context-specific

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd violinsta
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
violinsta/
├── public/                  # Static assets (audio, video, images)
├── src/
│   ├── components/         # React components
│   │   ├── common/         # Reusable components (Timer, ProgressBar)
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── practice/       # Practice-related components (DrillCard, DrillTimer)
│   │   └── tools/          # Practice tools (Metronome, Tuner, FingerboardMap)
│   ├── context/            # React Context providers
│   │   └── ProgressContext.tsx
│   ├── data/               # Static data
│   │   ├── achievements.ts
│   │   ├── drills.ts
│   │   └── lessons.ts
│   ├── hooks/              # Custom React hooks
│   │   ├── useAudio.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useProgress.ts
│   │   └── useTimer.ts
│   ├── pages/              # Page components
│   │   ├── DailyPractice.tsx
│   │   ├── Lessons.tsx
│   │   ├── LessonDetail.tsx
│   │   ├── Progress.tsx
│   │   └── Tools.tsx
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   ├── audio.ts
│   │   ├── storage.ts
│   │   └── timer.ts
│   ├── App.tsx             # Root component with routing
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎼 Core Functionality

### Daily Practice Flow

1. **Select Routine**: Choose from Beginner, Intermediate, or Advanced routines
2. **Start Session**: Click "Begin Practice Session" to start the first drill
3. **Complete Drills**: Work through each drill with the countdown timer
4. **Track Progress**: Watch your completion percentage increase
5. **Earn Achievements**: Unlock badges for consistency and milestones

### Learning Path

1. **Browse Lessons**: Explore structured modules organized by skill level
2. **Complete Lessons**: Read content, watch videos, complete checklists
3. **Practice Drills**: Apply lessons with related practice drills
4. **Track Completion**: Monitor module progress and lesson completion

### Progress Management

- **View Statistics**: See total practice time, streak, and session count
- **Review History**: Browse recent practice sessions
- **Export Data**: Download your progress as JSON
- **Import Data**: Restore progress on another device

## 🎹 Practice Tools Usage

### Metronome
- Adjust BPM with slider or +/- buttons
- Select time signature (2/4, 3/4, 4/4, 6/8)
- Visual beat indicator shows current beat
- First beat is accented

### Reference Tuner
- Click any string button to hear reference pitch
- Play all strings in sequence
- Use for tuning your violin
- Includes tuning tips and techniques

### Fingerboard Map
- Visual representation of first position notes
- Click any note to hear its pitch
- Toggle tape guide markers
- Includes finger number legend

## 💾 Data Persistence

All progress is automatically saved to browser localStorage:
- Completed drills and lessons
- Practice sessions and timestamps
- Unlocked achievements
- User preferences

**Export your data regularly** to avoid data loss when clearing browser storage.

## 🎯 Future Enhancements

- Custom drill creator
- Audio recording for self-review
- Advanced pitch detection for intonation feedback
- Multi-language support
- Progressive Web App (PWA) for offline access
- Sheet music display with integrated player
- Community features and teacher matching

## 🛠️ Technical Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Web Audio API** - Audio generation (metronome, reference tones)
- **LocalStorage** - Client-side persistence
- **CSS Variables** - Theming system
- **CSS Animations** - Smooth, performant animations

## 📝 License

This project is open source and available for educational purposes.

## 🎻 About

Violinista was designed to provide structured, accessible violin education through a beautiful, functional web application. The curriculum follows proven pedagogical methods, starting with fundamentals and progressing through scales, pieces, and musical expression.

---

**Start your violin journey today!** 🎵

Built with ♪ for aspiring violinists everywhere.
