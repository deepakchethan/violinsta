import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Violin Anatomy & Parts',
    module: 'foundation',
    weekRange: 'Week 1',
    duration: 15,
    description: 'Learn the names and functions of each part of the violin and bow',
    objectives: [
      'Identify all major parts of the violin',
      'Understand the function of each component',
      'Learn proper care and handling',
      'Recognize quality construction elements'
    ],
    content: {
      sections: [
        {
          title: 'Introduction',
          type: 'text',
          content: 'The violin is a beautiful and complex instrument with many interconnected parts. Understanding each component will help you care for your instrument and produce better sound.'
        },
        {
          title: 'The Body',
          type: 'video',
          content: 'Watch this detailed overview of the violin body components',
          mediaPath: '/video/anatomy/violin-body.mp4'
        },
        {
          title: 'The Bow',
          type: 'video',
          content: 'Learn about bow construction and components',
          mediaPath: '/video/anatomy/bow-parts.mp4'
        },
        {
          title: 'Knowledge Check',
          type: 'checklist',
          content: 'Can you identify these parts?',
          checklist: [
            { id: 'check-1', text: 'Scroll, pegs, and nut', completed: false },
            { id: 'check-2', text: 'Fingerboard and strings', completed: false },
            { id: 'check-3', text: 'Bridge and f-holes', completed: false },
            { id: 'check-4', text: 'Tailpiece and chin rest', completed: false },
            { id: 'check-5', text: 'Bow stick, hair, and frog', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-1'],
  },
  {
    id: 'lesson-2',
    title: 'Proper Posture & Positioning',
    module: 'foundation',
    weekRange: 'Week 1-2',
    duration: 20,
    description: 'Master the foundational stance and body positioning for violin playing',
    objectives: [
      'Establish balanced, relaxed standing position',
      'Position shoulders and neck correctly',
      'Understand the importance of posture for sound production',
      'Develop body awareness while playing'
    ],
    content: {
      sections: [
        {
          title: 'Why Posture Matters',
          type: 'text',
          content: 'Good posture is the foundation of violin playing. It allows for free movement, prevents injury, and enables better sound production. Poor posture leads to tension, fatigue, and limits your technical development.'
        },
        {
          title: 'Standing Position',
          type: 'video',
          content: 'Learn the optimal standing position for violin playing',
          mediaPath: '/video/posture/proper-stance.mp4'
        },
        {
          title: 'Common Mistakes',
          type: 'video',
          content: 'Identify and correct these common posture errors',
          mediaPath: '/video/posture/common-mistakes.mp4'
        },
        {
          title: 'Self-Assessment',
          type: 'checklist',
          content: 'Check your posture setup',
          checklist: [
            { id: 'posture-1', text: 'Feet shoulder-width apart, weight balanced', completed: false },
            { id: 'posture-2', text: 'Shoulders relaxed and level', completed: false },
            { id: 'posture-3', text: 'Head upright, not tilted', completed: false },
            { id: 'posture-4', text: 'Back straight but not rigid', completed: false },
            { id: 'posture-5', text: 'Arms free to move without restriction', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-1'],
  },
  {
    id: 'lesson-3',
    title: 'Holding the Violin',
    module: 'foundation',
    weekRange: 'Week 2-3',
    duration: 25,
    description: 'Learn to hold the violin securely and comfortably without tension',
    objectives: [
      'Position the violin correctly on the shoulder',
      'Use chin rest and shoulder rest effectively',
      'Hold violin without using left hand',
      'Maintain relaxed neck and shoulder muscles'
    ],
    content: {
      sections: [
        {
          title: 'The Three-Point Support',
          type: 'text',
          content: 'The violin rests on three points: your collarbone, shoulder, and jaw. This support should feel secure but never tight or tense.'
        },
        {
          title: 'Positioning the Violin',
          type: 'video',
          content: 'Step-by-step guide to proper violin placement',
          mediaPath: '/video/holding/violin-position.mp4'
        },
        {
          title: 'Left Hand Freedom Test',
          type: 'text',
          content: 'Your left hand should be completely free to move without supporting the violin. Practice letting go of the neck - the violin should stay in place.'
        },
        {
          title: 'Setup Checklist',
          type: 'checklist',
          content: 'Verify your violin hold',
          checklist: [
            { id: 'hold-1', text: 'Violin parallel to floor', completed: false },
            { id: 'hold-2', text: 'Scroll points to the left', completed: false },
            { id: 'hold-3', text: 'Can remove left hand without violin dropping', completed: false },
            { id: 'hold-4', text: 'Chin rests comfortably on chin rest', completed: false },
            { id: 'hold-5', text: 'No shoulder tension', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-1'],
    prerequisites: ['lesson-2'],
  },
  {
    id: 'lesson-4',
    title: 'The Bow Hold',
    module: 'foundation',
    weekRange: 'Week 3-4',
    duration: 30,
    description: 'Develop a relaxed, flexible bow hold that enables control and expression',
    objectives: [
      'Form proper bow grip with curved fingers',
      'Position thumb correctly at the frog',
      'Maintain flexibility in all finger joints',
      'Hold bow with minimal tension'
    ],
    content: {
      sections: [
        {
          title: 'Bow Hold Fundamentals',
          type: 'text',
          content: 'The bow hold is one of the most important technical elements. A proper grip allows for control, flexibility, and beautiful tone production.'
        },
        {
          title: 'Step-by-Step Bow Grip',
          type: 'video',
          content: 'Learn the correct bow hold from multiple angles',
          mediaPath: '/video/bow-hold/correct-grip.mp4'
        },
        {
          title: 'Common Bow Hold Mistakes',
          type: 'video',
          content: 'Identify and fix these typical errors',
          mediaPath: '/video/bow-hold/common-mistakes.mp4'
        },
        {
          title: 'Bow Hold Checklist',
          type: 'checklist',
          content: 'Check each element of your bow hold',
          checklist: [
            { id: 'bow-1', text: 'Thumb bent and placed on grip', completed: false },
            { id: 'bow-2', text: 'Index finger curved over stick', completed: false },
            { id: 'bow-3', text: 'Middle and ring fingers grouped together', completed: false },
            { id: 'bow-4', text: 'Pinky curved on top of stick', completed: false },
            { id: 'bow-5', text: 'All fingers flexible and relaxed', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-2'],
    prerequisites: ['lesson-3'],
  },
  {
    id: 'lesson-5',
    title: 'Open Strings Introduction',
    module: 'sound-production',
    weekRange: 'Week 4-6',
    duration: 30,
    description: 'Produce your first sounds on all four open strings',
    objectives: [
      'Draw bow straight and parallel to bridge',
      'Produce clear tone on each open string',
      'Control bow speed and pressure',
      'Practice smooth bow changes'
    ],
    content: {
      sections: [
        {
          title: 'Making Your First Sound',
          type: 'text',
          content: 'Open strings are the foundation of tone production. Before adding left hand fingers, we focus entirely on bow technique and sound quality.'
        },
        {
          title: 'Open String Technique',
          type: 'video',
          content: 'Watch proper open string bowing technique',
          mediaPath: '/video/techniques/open-strings.mp4'
        },
        {
          title: 'String Names and Pitches',
          type: 'audio',
          content: 'Listen to each open string pitch',
          mediaPath: '/audio/reference-tones/all-strings.mp3'
        },
        {
          title: 'Practice Goals',
          type: 'checklist',
          content: 'Master these skills on each string',
          checklist: [
            { id: 'open-1', text: 'Produce clear sound on G string', completed: false },
            { id: 'open-2', text: 'Produce clear sound on D string', completed: false },
            { id: 'open-3', text: 'Produce clear sound on A string', completed: false },
            { id: 'open-4', text: 'Produce clear sound on E string', completed: false },
            { id: 'open-5', text: 'Execute smooth bow changes', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-3', 'drill-4', 'drill-5', 'drill-6'],
    prerequisites: ['lesson-4'],
  },
  {
    id: 'lesson-6',
    title: 'First Position Basics',
    module: 'left-hand',
    weekRange: 'Week 8-10',
    duration: 35,
    description: 'Develop left hand technique and finger placement in first position',
    objectives: [
      'Understand first position finger patterns',
      'Place fingers accurately with proper spacing',
      'Develop finger independence and strength',
      'Maintain relaxed hand shape'
    ],
    content: {
      sections: [
        {
          title: 'Left Hand Position',
          type: 'text',
          content: 'First position is where we place our fingers closest to the scroll. Understanding proper finger placement and spacing is crucial for good intonation.'
        },
        {
          title: 'Finger Placement Technique',
          type: 'video',
          content: 'Learn proper first position hand shape and finger placement',
          mediaPath: '/video/finger-placement/first-position.mp4'
        },
        {
          title: 'Using Tape Guides',
          type: 'text',
          content: 'Tape guides help you learn finger spacing. Place tapes at half-step and whole-step intervals as visual and tactile references.'
        },
        {
          title: 'First Position Skills',
          type: 'checklist',
          content: 'Build these fundamental skills',
          checklist: [
            { id: 'first-1', text: 'Relaxed left hand shape maintained', completed: false },
            { id: 'first-2', text: 'Thumb positioned opposite first finger', completed: false },
            { id: 'first-3', text: 'Fingers curved and on fingertips', completed: false },
            { id: 'first-4', text: 'Accurate first finger placement', completed: false },
            { id: 'first-5', text: 'Proper finger spacing (half/whole steps)', completed: false },
          ]
        }
      ]
    },
    relatedDrills: ['drill-7', 'drill-8'],
    prerequisites: ['lesson-5'],
  },
];
