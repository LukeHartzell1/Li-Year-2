export type SlideType = 
  | 'cover'
  | 'stat'
  | 'persona'
  | 'list'
  | 'comparison'
  | 'text'
  | 'future'
  | 'final';

export interface SlideData {
  id: string;
  type: SlideType;
  duration: number; // Duration in seconds
  title?: string;
  subtitle?: string; // Or subtext
  stat?: string;
  text?: string;
  list?: string[];
  image?: string; // Placeholder for now
  leftStat?: { label: string; value: string | number; isWinner?: boolean };
  rightStat?: { label: string; value: string | number; isWinner?: boolean };
  extra?: {
    badge?: string;
    tag?: string;
    honorableMention?: string;
    tinyLine?: string;
    revealText?: string;
    stats?: { label: string; value: string }[];
  };
  theme?: 'love' | 'dark' | 'fireworks' | 'geometry';
}

export const slides: SlideData[] = [
  {
    id: 'cover',
    type: 'cover',
    duration: 8,
    title: 'Our Year Wrapped',
    subtitle: 'Year 2 of Li',
    theme: 'love'
  },
  {
    id: 'camera-roll',
    type: 'stat',
    duration: 10,
    stat: '32,487 photos taken',
    text: 'Lots of memories, not a whole lot of storage left.',
    theme: 'love'
  },
  {
    id: 'side-eye',
    type: 'stat',
    duration: 8,
    stat: '163 side-eyes delivered',
    text: 'A love language, I suppose.',
    theme: 'love'
  },
  {
    id: 'persona',
    type: 'persona',
    duration: 12,
    title: 'Your Couple Persona…',
    text: 'Primary activities: matcha, food, photos.',
    extra: {
      revealText: 'Big-Back Duo'
    },
    theme: 'love'
  },
  {
    id: 'photo-booth',
    type: 'stat',
    duration: 10,
    stat: '18 photo booth strips',
    text: 'Top 1% of couples that used a photobooth.',
    extra: {
      badge: '🏅 PHOTO BOOTH VETERANS'
    },
    theme: 'love'
  },
  {
    id: 'shoot-commute',
    type: 'stat',
    duration: 10,
    stat: '263 miles traveled for photoshoots',
    text: '…and I still got yelled at for the pictures.',
    theme: 'geometry'
  },
  {
    id: 'restaurant-level-up',
    type: 'text',
    duration: 8,
    title: 'You ate at 177 restaurants…',
    text: '…but these ones really stood out.',
    theme: 'geometry'
  },
  {
    id: 'frequent-plays',
    type: 'list',
    duration: 12,
    title: 'Most Frequent Plays',
    list: ['Taco Bell', 'Matcha Maiko', 'Dagu'],
    text: 'We were nothing if not consistent…',
    theme: 'geometry'
  },
  {
    id: 'best-ones',
    type: 'list',
    duration: 10,
    title: 'But the BEST Ones Were…',
    list: ['Tabla', 'MonChef 92', 'Haru Ichiban'],
    theme: 'geometry'
  },
  {
    id: 'halloween',
    type: 'stat',
    duration: 14,
    title: 'Halloween Was a Whole Season',
    extra: {
      stats: [
        { label: 'Halloween costumes', value: '4' },
        { label: 'views on our costume videos', value: '167.5K' }
      ],
      tag: '#viralforareason ;P'
    },
    text: '0% chance we were ever “low effort.”',
    theme: 'dark'
  },
  {
    id: 'memes',
    type: 'list',
    duration: 15,
    title: 'Top Memes of the Year',
    list: ['Nailong', 'boy', 'Italian brainrot'],
    extra: {
      honorableMention: 'Honorable mention: The girl in the red shirt that was a little too “excited”…',
      tinyLine: '(though only one of us ever found that funny…)'
    },
    theme: 'dark'
  },
  {
    id: 'love-island',
    type: 'stat',
    duration: 10,
    stat: '1,763 minutes watched',
    title: 'Love Island Watch Time',
    text: '…and many more minutes of Love Island TikToks watched and sent.',
    theme: 'love'
  },
  {
    id: 'matcha',
    type: 'stat',
    duration: 12,
    title: 'Matcha Meisters',
    extra: {
      stats: [
        { label: 'matchas total this year', value: '~135' },
        { label: 'spent (≈ $11 each)', value: '~$1,485' }
      ]
    },
    text: 'We are singlehandedly causing the matcha shortage.',
    theme: 'love'
  },
  {
    id: 'crawfish',
    type: 'comparison',
    duration: 12,
    title: 'Crawfish Eaten',
    leftStat: { label: 'Luke', value: 3 },
    rightStat: { label: 'Ivey', value: 993, isWinner: true },
    extra: {
      badge: 'CRAWFISH CHAMPION'
    },
    theme: 'love'
  },
  {
    id: 'not-easy',
    type: 'list',
    duration: 12,
    title: 'Even when it wasn’t easy…',
    list: ['long distance FaceTimes', 'showing up anyway', 'choosing each other on the tired days'],
    theme: 'dark'
  },
  {
    id: 'next-year',
    type: 'list',
    duration: 12,
    title: 'Coming Next Year…',
    list: ['even more matcha', 'even more food', 'even more photos', 'even more memories'],
    theme: 'love'
  },
  {
    id: 'headline',
    type: 'text',
    duration: 8,
    // title: 'The real headline', // Removed title
    text: 'But the most important thing coming…',
    theme: 'love'
  },
  {
    id: 'future',
    type: 'future',
    duration: 12,
    title: 'Years Together (Future)',
    text: 'How many years left together?',
    extra: {
      revealText: '∞'
    },
    theme: 'fireworks'
  },
  {
    id: 'final',
    type: 'final',
    duration: 10,
    title: 'I love you, ivey :)',
    theme: 'love'
  }
];
