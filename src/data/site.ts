export const SITE = {
  name: 'The Listening Room',
  therapistName: 'Ishita Jain',
  pronouns: 'she/her',
  title: 'Counselling Psychologist & Child Therapist',
  tagline: 'A space to be heard, without judgement.',
  description:
    'A gentle, judgement-free space with Ishita Jain, Counselling Psychologist and Child Therapist (M.A. Counselling Psychology). Explore 1:1 counselling, child-focused support, and mentoring.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thelisteningroom.vercel.app',
  instagramHandle: '@the.listening.room__',
  instagramUrl: 'https://www.instagram.com/the.listening.room__/',
  bookingFormUrl: 'https://forms.gle/jpYVFdo6L5yX8GBi8',
  email: 'psychwithishita@gmail.com',
  phone: '9521022713',
  sessionFormat: 'Online sessions available',
  locationNote: 'Online sessions (India-based practice; confirm timezone & in-person availability directly)',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/resources', label: 'Resources' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact' },
] as const;

export const CREDENTIALS = {
  education: ['M.A. in Counselling Psychology'],
  training: [
    'Intensive training in Trauma-Informed Therapy',
    'Specialized in Child Counselling',
  ],
  approaches: [
    'Cognitive Behavioural Therapy (CBT)',
    'Solution-Focused Brief Therapy (SFBT)',
    'Trauma-informed practice',
  ],
  experience: [
    'Working with children, adolescents, young adults, and adults',
    'Conducting 1:1 individual therapy sessions',
    'Supporting emotional wellbeing, behaviour, and development',
  ],
} as const;

export const THERAPY_STANCE = {
  wontBe: [
    "I won't have all the answers",
    'I won\'t try to "fix" you',
    "I won't reduce you to a diagnosis or label",
    "I won't judge you for your story",
    "I won't push you to share more than you're ready to",
    'I won\'t ask you to practice "tough love"',
  ],
  willBe: [
    'I will see & accept you exactly as you are',
    "I will remind you that you're stuck, not broken",
    'I will sit with you in the mud',
    'I will support you to find your own strength',
    'I will believe in you, always',
    'I will celebrate every single win',
  ],
} as const;

export interface InstagramPostItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  url: string;
}

export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    id: 'DXfj0MzAcg9',
    title: 'Welcome to a space where you are heard',
    category: 'Brand Story',
    image: '/assets/brand/you-are-heard-here.jpg',
    alt: 'The Listening Room illustration reading You Are Heard Here with a minimalist chair, lamp, and botanical line art',
    url: 'https://www.instagram.com/the.listening.room__/p/DXfj0MzAcg9/',
  },
  {
    id: 'Da2NdvIxqwW',
    title: 'What therapy with me will & won’t be',
    category: 'Therapeutic Approach',
    image: '/assets/instagram/what-therapy-will-be.jpg',
    alt: 'Split graphic featuring Ishita Jain and a list of what therapy with her will and will not be',
    url: 'https://www.instagram.com/the.listening.room__/p/Da2NdvIxqwW/',
  },
  {
    id: 'Dgt-HqGPXbG',
    title: 'Your experiences deserve to be taken seriously',
    category: 'Anxiety & Depression',
    image: '/assets/instagram/anxiety-depression-awareness.jpg',
    alt: 'Ishita Jain speaking in a warm indoor reel about navigating anxiety and depression without stigma',
    url: 'https://www.instagram.com/the.listening.room__/reel/Dgt-HqGPXbG/',
  },
  {
    id: 'Dgr6TxNv1fy',
    title: 'Stay soft. Learn to protect your boundaries',
    category: 'Boundaries',
    image: '/assets/instagram/emotional-boundaries-soft-heart.jpg',
    alt: 'Reel cover on emotional boundaries and healing while staying gentle',
    url: 'https://www.instagram.com/the.listening.room__/reel/Dgr6TxNv1fy/',
  },
  {
    id: 'Df4lUIevTpT',
    title: 'Understanding the child within every version of us',
    category: 'Inner Child',
    image: '/assets/instagram/inner-child-experiences.jpg',
    alt: 'Reel cover exploring childhood experiences and the need to feel loved, seen, and included',
    url: 'https://www.instagram.com/the.listening.room__/reel/Df4lUIevTpT/',
  },
  {
    id: 'DgwtKGjvimP',
    title: 'Emotional availability & healthy relationships',
    category: 'Relationships',
    image: '/assets/instagram/relationships-emotional-availability.jpg',
    alt: 'Reel cover discussing emotional availability and healthy relationship expectations',
    url: 'https://www.instagram.com/the.listening.room__/reel/DgwtKGjvimP/',
  },
  {
    id: 'DgpLEdbkYUs',
    title: 'Why environment matters for personal growth',
    category: 'Personal Growth',
    image: '/assets/resources/water-a-plant-growth.jpg',
    alt: 'Editorial graphic reading You can water a plant every day and still wonder why it is not growing',
    url: 'https://www.instagram.com/the.listening.room__/p/DgpLEdbkYUs/',
  },
  {
    id: 'DgUujKbPJ2j',
    title: 'A gentle reminder: check on your funny friends',
    category: 'Emotional Awareness',
    image: '/assets/resources/check-on-funny-friends.jpg',
    alt: 'Minimalist note graphic reminding readers to check in on friends who always seem cheerful',
    url: 'https://www.instagram.com/the.listening.room__/p/DgUujKbPJ2j/',
  },
];
