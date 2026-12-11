export interface FAQItem {
  question: string;
  answer: string;
  needsConfirmation?: boolean;
}

export const FAQS: FAQItem[] = [
  {
    question: 'Do I need to know exactly what to say before reaching out?',
    answer:
      'No. You do not need to have everything figured out or explain your feelings perfectly. You can begin with a simple question or share that you are curious about starting support.',
  },
  {
    question: 'How do I book or enquire about a session?',
    answer:
      'You can fill out the official Google Form linked across this website, send an email to psychwithishita@gmail.com, call 9521022713, or send a direct message on Instagram (@the.listening.room__). Once you reach out, we will talk briefly to understand what you need and discuss next steps.',
  },
  {
    question: 'Are sessions available online?',
    answer:
      'Yes, online sessions are available. You can confirm scheduling, timezone, and platform details when you enquire.',
  },
  {
    question: 'Do you work with children and adolescents?',
    answer:
      'Yes. Ishita Jain is specialized in Child Counselling and works with children (supporting emotions, behaviour, and development), adolescents (navigating identity, pressure, and relationships), and adults.',
  },
  {
    question: 'What is the difference between 1:1 counselling and mentoring?',
    answer:
      '1:1 Counselling is a therapeutic space grounded in counselling psychology and trauma-informed care to explore emotional patterns, anxiety, stress, or life transitions. Mentoring is a non-clinical space focused on reflection, self-awareness, and personal growth. When you enquire, we can help clarify which option fits your needs.',
  },
  {
    question: 'How long does a session last, and what are the fees?',
    answer:
      'Session duration, fees, and sliding-scale or accessible therapy options are shared directly during your initial enquiry so you have clear information before committing. (Exact public fee schedule and session length are pending client confirmation for display on the website.)',
    needsConfirmation: true,
  },
  {
    question: 'What happens if I need to reschedule a session?',
    answer:
      'Rescheduling and cancellation guidelines are shared when confirming your booking. Please reach out directly via email or phone as early as possible if you need to adjust a session time. (Specific notice-window policy is pending client confirmation.)',
    needsConfirmation: true,
  },
  {
    question: 'How is my personal information handled?',
    answer:
      'Please avoid sharing sensitive or detailed mental health histories in a general website enquiry form. Enquiries submitted via the Google Form or email are used solely to respond to your request and discuss suitability. Please review our Privacy Policy for full details.',
  },
];
