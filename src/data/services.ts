export interface ServiceInfo {
  slug: string;
  href: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whoItSupports: string;
  focusAreas: { title: string; description: string }[];
  process: string[];
  ctaLabel: string;
}

export const SERVICES: ServiceInfo[] = [
  {
    slug: 'individual-counselling',
    href: '/services/individual-counselling',
    name: '1:1 Individual Counselling',
    shortTitle: '1:1 Counselling',
    tagline: 'A dedicated, trauma-informed space to slow down and be heard.',
    summary:
      'One-on-one sessions with Ishita Jain to talk through what feels heavy, make sense of emotional patterns, and explore gentle ways forward at your own pace.',
    whoItSupports:
      'Adults and adolescents navigating anxiety, stress, relationship challenges, self-doubt, or life transitions.',
    focusAreas: [
      {
        title: 'Anxiety & Overthinking',
        description: 'When your mind just won’t slow down and constant worry feels exhausting.',
      },
      {
        title: 'Stress & Burnout',
        description: 'When everyday responsibilities and emotional load start feeling like too much.',
      },
      {
        title: 'Self-Esteem & Confidence',
        description: 'When self-doubt and harsh inner narratives keep holding you back.',
      },
      {
        title: 'Relationship Challenges',
        description: 'When connections, boundaries, or communication feel confusing or heavy.',
      },
      {
        title: 'Emotional Overwhelm',
        description: 'When you feel numb, tangled, or unsure of what you are even feeling anymore.',
      },
      {
        title: 'Life Transitions',
        description: 'When you feel stuck, lost, or uncertain about what comes next.',
      },
    ],
    process: [
      'Reach out via the enquiry form, email, or Instagram DM — a simple question is enough.',
      'Have an initial conversation to understand what you are looking for and confirm online availability.',
      'Begin 1:1 sessions at a pace that feels safe, respectful, and collaborative.',
    ],
    ctaLabel: 'Enquire about 1:1 Counselling',
  },
  {
    slug: 'child-therapy',
    href: '/services/child-therapy',
    name: 'Child-Focused Support',
    shortTitle: 'Child-Focused Support',
    tagline: 'Thoughtful, age-aware emotional support for children and adolescents.',
    summary:
      'Specialized support grounded in Child Counselling to help children and young people express emotions, navigate developmental challenges, and feel understood.',
    whoItSupports:
      'Children (supporting emotions, behaviour, and development) and adolescents (navigating identity, pressure, and relationships), alongside parents or guardians.',
    focusAreas: [
      {
        title: 'Emotional Expression',
        description: 'Helping children name, understand, and express big feelings safely.',
      },
      {
        title: 'Behaviour & Development',
        description: 'Exploring what behaviours may be communicating in a supportive, non-punitive way.',
      },
      {
        title: 'Adolescent Identity & Pressure',
        description: 'Supporting teens through academic stress, peer dynamics, and self-understanding.',
      },
      {
        title: 'Family & Caregiver Guidance',
        description: 'Initial discussions with parents or guardians to understand context and suitability.',
      },
    ],
    process: [
      'Parent or guardian reaches out through the enquiry form to share basic context.',
      'An initial discussion explores the child’s needs, age suitability, and safeguarding considerations.',
      'Collaborative support begins with clear communication between therapist, child, and caregivers.',
    ],
    ctaLabel: 'Enquire about Child-Focused Support',
  },
  {
    slug: 'mentoring',
    href: '/services/mentoring',
    name: 'Accessible Mentoring',
    shortTitle: 'Mentoring',
    tagline: 'Guided reflection, self-awareness, and personal growth.',
    summary:
      'Accessible mentoring offered through The Listening Room for individuals seeking structured reflection, clarity, and personal growth outside of clinical psychotherapy.',
    whoItSupports:
      'Individuals looking for a reflective, supportive space for personal growth, clarity, and everyday self-awareness.',
    focusAreas: [
      {
        title: 'Self-Awareness & Reflection',
        description: 'Noticing personal patterns, values, and what helps you feel grounded.',
      },
      {
        title: 'Personal Growth',
        description: 'Building intentional habits, healthier self-talk, and clearer boundaries.',
      },
      {
        title: 'Navigating Everyday Decisions',
        description: 'Talking through direction, transitions, and practical next steps.',
      },
    ],
    process: [
      'Share your interest in mentoring via the enquiry form or email.',
      'Clarify format, goals, and whether mentoring or counselling is the better fit.',
      'Begin sessions tailored to your goals for reflection and growth.',
    ],
    ctaLabel: 'Enquire about Mentoring',
  },
];
