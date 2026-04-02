import { Drill, PracticeRoutine } from '../types';

export const drills: Drill[] = [
  {
    id: 'drill-1',
    name: 'Posture Check',
    category: 'posture',
    duration: 180,
    description: 'Establish proper stance, shoulder position, and violin placement',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Keep shoulders relaxed and level',
      'Position violin parallel to the floor',
      'Check chin rest placement',
      'Verify left hand freedom of movement'
    ],
    videoPath: '/video/posture/proper-stance.mp4',
    imagePath: '/images/diagrams/posture-reference.jpg',
    difficulty: 'beginner',
  },
  {
    id: 'drill-2',
    name: 'Bow Hold Practice',
    category: 'bow',
    duration: 300,
    description: 'Perfect your bow grip with relaxed fingers and proper thumb placement',
    instructions: [
      'Place thumb at the frog on the side',
      'Curve all fingers naturally',
      'Keep pinky rounded on top',
      'Check for tension in hand',
      'Practice lifting bow with proper grip'
    ],
    videoPath: '/video/bow-hold/correct-grip.mp4',
    difficulty: 'beginner',
  },
  {
    id: 'drill-3',
    name: 'Open String G',
    category: 'technique',
    duration: 180,
    description: 'Long, sustained bows on the G string focusing on tone quality',
    instructions: [
      'Start at the frog with down bow',
      'Use full bow length',
      'Keep bow parallel to bridge',
      'Listen for consistent tone',
      'Practice bow changes smoothly'
    ],
    audioPath: '/audio/reference-tones/g-string.mp3',
    difficulty: 'beginner',
  },
  {
    id: 'drill-4',
    name: 'Open String D',
    category: 'technique',
    duration: 180,
    description: 'Practice smooth bow changes and consistent sound on D string',
    instructions: [
      'Focus on D string only',
      'Maintain contact point near bridge',
      'Use consistent bow speed',
      'Practice crescendo and diminuendo',
      'Ensure clean tone without scratching'
    ],
    audioPath: '/audio/reference-tones/d-string.mp3',
    difficulty: 'beginner',
  },
  {
    id: 'drill-5',
    name: 'Open String A',
    category: 'technique',
    duration: 180,
    description: 'Develop control on the A string with varied bow patterns',
    instructions: [
      'Practice on A string',
      'Try different bow speeds',
      'Work on articulation',
      'Practice string crossings from D to A',
      'Maintain tone quality throughout'
    ],
    audioPath: '/audio/reference-tones/a-string.mp3',
    difficulty: 'beginner',
  },
  {
    id: 'drill-6',
    name: 'Open String E',
    category: 'technique',
    duration: 180,
    description: 'Master the highest string with consistent tone and control',
    instructions: [
      'Use lighter bow pressure on E',
      'Keep bow speed consistent',
      'Avoid harsh, scratchy sound',
      'Practice soft dynamics',
      'Work on clarity and resonance'
    ],
    audioPath: '/audio/reference-tones/e-string.mp3',
    difficulty: 'beginner',
  },
  {
    id: 'drill-7',
    name: 'First Finger Placement',
    category: 'left-hand',
    duration: 300,
    description: 'Establish proper first finger position on all strings',
    instructions: [
      'Place tape guides for reference',
      'Practice first finger on G string',
      'Check intonation with reference pitch',
      'Move through all strings',
      'Focus on consistent finger curve'
    ],
    difficulty: 'beginner',
    prerequisites: ['drill-3', 'drill-4'],
  },
  {
    id: 'drill-8',
    name: 'A Major Scale',
    category: 'scales',
    duration: 300,
    description: 'One octave A major scale with proper finger placement',
    instructions: [
      'Start on open A string',
      'Place fingers 1-2-3 in sequence',
      'Cross to E string with first finger',
      'Continue pattern on E string',
      'Practice ascending and descending',
      'Use metronome at comfortable tempo'
    ],
    difficulty: 'intermediate',
    prerequisites: ['drill-7'],
  },
  {
    id: 'drill-9',
    name: 'Bow Control Exercise',
    category: 'bow',
    duration: 240,
    description: 'Develop precise bow control with varied rhythms',
    instructions: [
      'Practice long bows (whole notes)',
      'Try half notes with bow division',
      'Work on quarter notes',
      'Practice eighth notes',
      'Combine different rhythms'
    ],
    difficulty: 'intermediate',
  },
  {
    id: 'drill-10',
    name: 'Twinkle Variation',
    category: 'pieces',
    duration: 300,
    description: 'Practice the first variation of Twinkle at a comfortable tempo',
    instructions: [
      'Review finger pattern',
      'Start very slowly',
      'Focus on intonation',
      'Gradually increase tempo',
      'Add musical expression'
    ],
    audioPath: '/audio/pieces/twinkle-slow.mp3',
    difficulty: 'intermediate',
    prerequisites: ['drill-8'],
  },
];

export const routines: PracticeRoutine[] = [
  {
    id: 'routine-beginner',
    name: 'Beginner Essentials',
    level: 'beginner',
    drills: [
      drills[0], // Posture Check
      drills[1], // Bow Hold
      drills[2], // Open G
      drills[3], // Open D
    ],
    warmup: [drills[0]],
    main: [drills[1], drills[2], drills[3]],
    cooldown: [],
    totalDuration: 840, // 14 minutes
  },
  {
    id: 'routine-intermediate',
    name: 'Technique Builder',
    level: 'intermediate',
    drills: [
      drills[0], // Posture
      drills[2], // Open G
      drills[3], // Open D
      drills[4], // Open A
      drills[6], // First Finger
      drills[7], // A Major Scale
    ],
    warmup: [drills[0], drills[2]],
    main: [drills[3], drills[4], drills[6], drills[7]],
    cooldown: [],
    totalDuration: 1320, // 22 minutes
  },
  {
    id: 'routine-advanced',
    name: 'Complete Practice',
    level: 'advanced',
    drills: drills,
    warmup: [drills[0], drills[2], drills[3]],
    main: [drills[4], drills[5], drills[6], drills[7], drills[8]],
    cooldown: [drills[9]],
    totalDuration: 2340, // 39 minutes
  },
];
