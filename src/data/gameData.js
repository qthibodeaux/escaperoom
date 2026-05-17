// ============================================
// DR. JESSICA ESCAPE ROOM — GAME DATA
// ============================================

// --- VIDEO URLS ---
// If a video is null, a fun fallback message plays instead.
export const VIDEOS = {
  intro: null,
  room1Sharon: 'https://youtube.com/shorts/bP1eZo80-eY',
  room1Lenchi: 'https://youtube.com/shorts/RpYxCfNCsIU',
  room2Joann: 'https://youtube.com/shorts/66pRe6Gx84I',
  room2News: 'https://youtu.be/wIojdQ-X0Vs',
  room2Pizza: 'https://youtu.be/l_avlLUMgek',
  room3Elizabeth: 'https://youtube.com/shorts/tsIRZlbp00g',
  room3Jonathan: 'https://youtube.com/shorts/0bRutia4zMA',
  finalGroupVideo: null, // No group video — finale skips to keepsake
};

// --- PROFILE FIELDS ---
// Each field unlocks when specific puzzles are solved.
export const PROFILE_FIELDS = [
  // PAST (Room 1)
  { id: 'hometown', label: 'Hometown', value: 'Dallas', category: 'past', unlockPuzzle: 'r1p1' },
  { id: 'areacode', label: 'Area Code', value: '2-1-4', category: 'past', unlockPuzzle: 'r1p1' },
  { id: 'apartment', label: 'Apartment', value: '3-4-2-1', category: 'past', unlockPuzzle: 'r1p2' },
  { id: 'highschool', label: 'High School', value: 'Skyline', category: 'past', unlockPuzzle: 'r1p3' },
  { id: 'crew', label: 'Crew', value: 'Soul Steppers', category: 'past', unlockPuzzle: 'r1p4' },
  { id: 'callout', label: 'Callout', value: 'STEP ON IT', category: 'past', unlockPuzzle: 'r1p4' },
  { id: 'college', label: 'College', value: 'UTD', category: 'past', unlockPuzzle: 'r1p5' },

  // PRESENT (Room 2)
  { id: 'motherinlaw', label: 'Mother-in-Law', value: 'Joann', category: 'present', unlockPuzzle: 'r2p1' },
  { id: 'yearstogether', label: 'Years Together', value: '23', category: 'present', unlockPuzzle: 'r2p1' },
  { id: 'kids', label: 'Kids', value: 'Tyler & James', category: 'present', unlockPuzzle: 'r2p2' },
  { id: 'pizza', label: 'Inside Joke', value: 'I Brought Pizza', category: 'present', unlockPuzzle: 'r2p3' },
  { id: 'blueshirt', label: 'Inside Joke', value: 'Blue Shirt', category: 'present', unlockPuzzle: 'r2p5' },
  { id: 'firsthome', label: 'First Home', value: '8-6-1-0 Citation', category: 'present', unlockPuzzle: 'r2p6' },

  // FUTURE (Room 3)
  { id: 'anniversary', label: 'Anniversary', value: '15', category: 'future', unlockPuzzle: 'r3p2' },
  { id: 'adventure', label: 'Adventure', value: 'Paris', category: 'future', unlockPuzzle: 'r3p2' },
  { id: 'jonathanmsg', label: 'Brother\'s Message', value: 'Jonathan Remembers', category: 'future', unlockPuzzle: 'r3p4' },
  { id: 'dream', label: 'Dream', value: 'Principal', category: 'future', unlockPuzzle: 'r3p5' },

  // TRAITS (Unlock at finale)
  { id: 'organized', label: 'Trait', value: 'Organized', category: 'traits', unlockPuzzle: 'FINALE' },
  { id: 'loyal', label: 'Trait', value: 'Loyal', category: 'traits', unlockPuzzle: 'FINALE' },
  { id: 'rideordie', label: 'Trait', value: 'Ride-or-die', category: 'traits', unlockPuzzle: 'FINALE' },
  { id: 'extraordinary', label: 'Trait', value: 'Extraordinary', category: 'traits', unlockPuzzle: 'FINALE' },
  { id: 'irreplaceable', label: 'Trait', value: 'Irreplaceable', category: 'traits', unlockPuzzle: 'FINALE' },
  { id: 'steponit', label: 'Trait', value: 'STEP ON IT', category: 'traits', unlockPuzzle: 'FINALE' },
];

// --- PUZZLES ---
export const PUZZLES = {
  room1: {
    title: 'The Past',
    subtitle: 'Where it all began',
    puzzles: [
      {
        id: 'r1p1',
        name: "Sharon's Testimony",
        code: '214',
        codeType: 'number',
        hint: "Dallas area code... your mom was supposed to put emphasis on the numbers but she wanted to be Viola Davis",
        hasVideo: 'room1Sharon',
        clueReveal: {
          title: "Sharon's Testimony",
          body: 'A voice from your past reaches out. Someone who knew you when you were young.',
          nextLocation: 'Find the dominoes. Their total will unlock the next memory.',
        },
      },
      {
        id: 'r1p2',
        name: 'Domino Diagnosis',
        code: '3421',
        codeType: 'number',
        hint: 'Start north. The dominoes, put together, represent a number from a domicile of the past.',
        clueReveal: {
          title: 'Domino Diagnosis',
          body: 'Numbers falling into place. A pattern only you would recognize.',
          nextLocation: 'Find the book from your high school days.',
        },
      },
      {
        id: 'r1p3',
        name: 'Skyline Yearbook',
        code: 'SKYLINE',
        codeType: 'text',
        hint: 'The code is hidden in your yearbook',
        clueReveal: {
          title: 'Skyline Yearbook',
          body: 'High school memories. The place where it all started.',
          nextLocation: 'A friend from college has a message for you.',
        },
      },
      {
        id: 'r1p4',
        name: "Lenchi's Hype",
        code: 'CONTINUE',
        codeType: 'text',
        hint: 'Tap Continue after watching',
        hasVideo: 'room1Lenchi',
        isVideoOnly: true,
        clueReveal: {
          title: "Lenchi's Hype",
          body: 'UTD. Phase 8. The step team. You remember the callout.',
          nextLocation: 'There are balloons on the floor. Step on every single one.',
        },
      },
      {
        id: 'r1p5',
        name: 'Balloon Stomp',
        code: '1208',
        codeType: 'number',
        hint: 'The numbers hidden in the balloons',
        clueReveal: {
          title: 'Balloon Stomp',
          body: 'Five bursts of light. Five numbers revealed. The past is now whole.',
          nextLocation: 'Chapter 1 is complete. The present awaits.',
        },
      },
    ],
    completionReward: {
      title: 'The Past Lives On',
      message: 'Your earliest memories are returning. The foundation of who you are is strong.',
    },
  },

  room2: {
    title: 'The Present',
    subtitle: 'The life you have built',
    puzzles: [
      {
        id: 'r2p1',
        name: "Joann's Statement",
        code: '23',
        codeType: 'number',
        hint: 'How many years your mother-in-law has known you',
        hasVideo: 'room2Joann',
        clueReveal: {
          title: "Joann's Statement",
          body: 'A character witness from the woman who watched you become family.',
          nextLocation: 'Your prescription is ready. Count the red cards.',
        },
      },
      {
        id: 'r2p2',
        name: 'UNO Prescription',
        code: '52',
        codeType: 'number',
        hint: 'Red cards total + 23',
        clueReveal: {
          title: 'UNO Prescription',
          body: 'A game that became a memory. The red cards hold the key.',
          nextLocation: 'Breaking news incoming.',
        },
      },
      {
        id: 'r2p3',
        name: 'Breaking News',
        code: '0416',
        codeType: 'number',
        hint: 'Quincy forgot to edit the video',
        hasVideo: 'room2News',
        isVideoOnly: true,
        clueReveal: {
          title: 'Breaking News',
          body: 'A broadcast from the memory ward. Pizza has been confirmed.',
          nextLocation: 'Quincy forgot to edit the video. The code is 0416.',
        },
      },
      {
        id: 'r2p4',
        name: 'I Brought Pizza',
        code: 'PIZZA',
        codeType: 'text',
        hint: 'The suspect\'s statement',
        hasVideo: 'room2Pizza',
        clueReveal: {
          title: 'I Brought Pizza',
          body: 'The suspect is in custody. The memory ward is secure.',
          nextLocation: 'Check the evidence board. Something about a blue shirt.',
        },
      },
      {
        id: 'r2p5',
        name: 'Blue Shirt',
        code: 'WHOOSH',
        codeType: 'text',
        hint: 'The word revealed by UV ink on the evidence board',
        clueReveal: {
          title: 'Blue Shirt',
          body: 'An inside joke that became a bond. The evidence is clear.',
          nextLocation: 'Find the hidden word.',
        },
      },
      {
        id: 'r2p6',
        name: 'Word Hunt',
        code: 'CITATION',
        codeType: 'text',
        hint: 'Your first home address',
        clueReveal: {
          title: 'Word Hunt',
          body: 'The place where you first built a life together.',
          nextLocation: 'Chapter 2 is complete. The future awaits.',
        },
      },
    ],
    completionReward: {
      title: 'The Present is Beautiful',
      message: 'Your life today is full of love. You have so much to hold onto.',
    },
  },

  room3: {
    title: 'The Future',
    subtitle: 'What awaits ahead',
    puzzles: [
      {
        id: 'r3p1',
        name: 'Tyler & James',
        code: '39',
        codeType: 'number',
        hint: 'Tyler\'s envelope + James\'s envelope',
        clueReveal: {
          title: 'Tyler & James',
          body: 'Your sons have a message. Two numbers. One heart.',
          nextLocation: 'Elizabeth has a memory to share.',
        },
      },
      {
        id: 'r3p2',
        name: "Elizabeth's Paris",
        code: '15',
        codeType: 'number',
        hint: 'How many years you have been married',
        hasVideo: 'room3Elizabeth',
        clueReveal: {
          title: "Elizabeth's Paris",
          body: 'Year fifteen. The anniversary trip. You thrived in Paris.',
        nextLocation: 'Match the puzzle.',
        },
      },
      {
        id: 'r3p3',
        name: 'Dice Puzzle',
        code: '30',
        codeType: 'number',
        hint: 'Dice values + 15',
        clueReveal: {
          title: 'Dice Puzzle',
          body: 'The dice fall where they may. The numbers add up to destiny.',
          nextLocation: 'Your brother has one more thing to say.',
        },
      },
      {
        id: 'r3p4',
        name: "Jonathan's Message",
        code: '17',
        codeType: 'number',
        hint: 'Your birthday',
        hasVideo: 'room3Jonathan',
        clueReveal: {
          title: "Jonathan's Message",
          body: 'Your brother has something to tell you.',
          nextLocation: 'Open the drawer.'
        },
      },
      {
        id: 'r3p5',
        name: "Q's Letter",
        code: 'WAKEUP',
        codeType: 'text',
        hint: 'Read the letter. Then tell the website you are awake.',
        isBridge: true,
        clueReveal: {
          title: "Q's Letter",
          body: 'A letter from the one who loves you most. Read every word.',
          nextLocation: 'Tap "I am awake" when you are ready.',
        },
      },
    ],
    completionReward: {
      title: 'The Future is Bright',
      message: 'Your dreams are within reach. It is time to wake up and live them.',
    },
  },
};

// --- NARRATION ---
export const NARRATION = {
  intro: {
    header: 'A Dream of Memories',
    subheader: 'An experience for Jessica',
    lines: [
      'Jessica has drifted into a deep sleep.',
      'Her memories are scattered across time —',
      'fragments of the past, present, and future.',
      '',
      'To wake her, we must recover each memory.',
      'Solve the puzzles. Enter the codes.',
      '',
      'Begin in Chapter 1. The past is waiting.',
    ],
  },

  room1Start: {
    header: 'Chapter 1 — The Past',
    subheader: 'Where it all began',
    lines: [
      'The earliest memories are the most fragile.',
      'Childhood. Home. The people who shaped you.',
      '',
      'Recover these memories to rebuild the foundation.',
      'Solve each puzzle and enter the code.',
    ],
  },

  room2Start: {
    header: 'Chapter 2 — The Present',
    subheader: 'The life you have built',
    lines: [
      'Your present is your anchor.',
      'The love that surrounds you every day.',
      '',
      'These memories will pull you back to consciousness.',
      'They are worth fighting for.',
    ],
  },

  room3Start: {
    header: 'Chapter 3 — The Future',
    subheader: 'What awaits ahead',
    lines: [
      'The future gives us hope.',
      'Dreams unlived. Adventures waiting.',
      '',
      'See what lies ahead —',
      'and choose to wake up for it.',
    ],
  },

  finalWakeUp: {
    header: 'A Life Remembered',
    subheader: 'Memory Reconstruction Complete',
    lines: [
      'Patient: Jessica',
      'Status: Fully Awake',
      'Heart: Full',
      'Memories: Restored',
      '',
      'Past · Present · Future: Whole',
      '',
      'This is what your family wants you to know:',
      '',
      'You are the center of our world.',
      'The glue that holds us together.',
      'The laugh we wait for at every gathering.',
      '',
      'We see how hard you work.',
      'We see how deeply you love.',
      'We see you — all of you —',
      'and we would not change a single thing.',
      '',
      'You are organized, loyal, ride-or-die.',
      'Extraordinary. Irreplaceable.',
      'And yes — you make us STEP ON IT.',
      '',
      'Welcome back, Jessica.',
      'Happy Birthday. We love you.',
    ],
  },
};

// --- VITALS CONFIG ---
export const VITALS_CONFIG = {
  stages: {
    flatline: {
      heartRate: 0,
      label: '0%',
      status: 'Lost',
      ekgSpeed: 0,
      ekgPattern: 'flatline',
    },
    critical: {
      heartRate: 30,
      label: '30%',
      status: 'Fragmented',
      ekgSpeed: 2000,
      ekgPattern: 'slow',
    },
    improving: {
      heartRate: 65,
      label: '65%',
      status: 'Returning',
      ekgSpeed: 920,
      ekgPattern: 'normal',
    },
    awake: {
      heartRate: 100,
      label: '100%',
      status: 'Whole',
      ekgSpeed: 600,
      ekgPattern: 'strong',
    },
    celebration: {
      heartRate: 100,
      label: '100%',
      status: 'Awake',
      ekgSpeed: 500,
      ekgPattern: 'celebration',
    },
  },
};

// --- ERROR MESSAGES ---
export const ERROR_MESSAGES = [
  'That memory remains hidden — try again',
  'Not quite. The truth is still buried.',
  "That doesn't match what the heart remembers.",
  'The memory stays locked. Look closer.',
  'Incorrect. The past will not reveal itself to guesses.',
];

export function getRandomError() {
  return ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)];
}
