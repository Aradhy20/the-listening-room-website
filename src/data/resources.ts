export interface ResourceArticle {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | 'Mental Wellbeing'
    | 'Emotional Awareness'
    | 'Self-Compassion'
    | 'Relationships & Boundaries'
    | 'Childhood & Parenting'
    | 'Personal Growth';
  image: string;
  imageAlt: string;
  readingTime: string;
  publishedAt: string;
  instagramUrl?: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const RESOURCE_CATEGORIES = [
  'All',
  'Mental Wellbeing',
  'Emotional Awareness',
  'Self-Compassion',
  'Relationships & Boundaries',
  'Childhood & Parenting',
  'Personal Growth',
] as const;

export const ARTICLES: ResourceArticle[] = [
  {
    slug: 'when-it-feels-like-too-much-understanding-anxiety',
    title: 'When Anxiety Isn’t “All in Your Head”: Gentle First Steps',
    excerpt:
      'Why dismissing anxiety or low mood makes things heavier, and five grounded ways to start caring for yourself when your mind won’t slow down.',
    category: 'Mental Wellbeing',
    image: '/assets/instagram/anxiety-depression-awareness.jpg',
    imageAlt: 'Ishita Jain discussing anxiety and depression awareness in an educational reel',
    readingTime: '4 min read',
    publishedAt: 'December 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/Dgt-HqGPXbG/',
    sections: [
      {
        heading: 'Your experiences deserve to be taken seriously',
        paragraphs: [
          'One of the most common things people hear when they open up about anxiety or persistent sadness is: "It’s all in your head." Even when well-meaning, that phrase can leave you feeling dismissed, misunderstood, or hesitant to speak up again.',
          'Emotional distress is not a personal flaw or something you can simply switch off on command. It shows up in your thoughts, your sleep, your energy, and your body.',
        ],
      },
      {
        heading: 'Small, realistic ways to begin',
        paragraphs: [
          'When everything feels overwhelming, big dramatic fixes rarely feel doable. Instead, starting small helps restore a sense of steadiness: naming what you are feeling without judging it, reducing unnecessary sensory or information overload, and reaching out to one safe person.',
          'You do not have to wait until things reach a breaking point to ask for support. Talking with a counselling psychologist can offer a calm space to untangle what has been building up.',
        ],
      },
    ],
    keyTakeaways: [
      'Dismissing anxiety as "all in your head" adds shame to an already heavy experience.',
      'Start with small, manageable grounding steps rather than forcing instant fixes.',
      'Reaching out for support is valid even when you cannot explain everything perfectly.',
    ],
  },
  {
    slug: 'stay-soft-protect-your-boundaries',
    title: 'Stay Soft, Protect Your Boundaries: Boundaries Are Not Walls',
    excerpt:
      'How to care deeply without losing yourself, and why healthy emotional boundaries protect connection rather than shutting people out.',
    category: 'Relationships & Boundaries',
    image: '/assets/instagram/emotional-boundaries-soft-heart.jpg',
    imageAlt: 'Graphic on staying soft while protecting emotional boundaries',
    readingTime: '4 min read',
    publishedAt: 'December 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/Dgr6TxNv1fy/',
    sections: [
      {
        heading: 'Why we sometimes confuse boundaries with coldness',
        paragraphs: [
          'After being hurt, it is natural to want to put up armour and stop caring altogether. Yet becoming emotionally guarded often leaves us feeling isolated, even when we are trying to stay safe.',
          'Boundaries are different from walls. Walls keep everyone out; boundaries clarify what you can sustainably give and what you need in order to feel respected.',
        ],
      },
      {
        heading: 'Practising gentle, honest limits',
        paragraphs: [
          'A boundary does not have to be harsh to be clear. It can sound like: "I care about you, and I need a little quiet time tonight before we talk this through," or "I’m not available to take that on right now."',
          'Protecting your emotional energy is what allows you to remain warm, present, and genuine in the relationships that matter.',
        ],
      },
    ],
    keyTakeaways: [
      'Boundaries protect your capacity to stay open and kind without burning out.',
      'Clear communication is more sustainable than silent resentment or total withdrawal.',
      'Learning boundaries is a gradual skill, especially if you grew up prioritizing everyone else first.',
    ],
  },
  {
    slug: 'the-child-who-still-wants-to-be-seen',
    title: 'Behind Every Version of Us: Understanding Childhood Emotional Needs',
    excerpt:
      'Exploring how early experiences of feeling seen, heard, and included continue to shape how we respond to stress and relationships today.',
    category: 'Childhood & Parenting',
    image: '/assets/instagram/inner-child-experiences.jpg',
    imageAlt: 'Reel cover on childhood experiences and the need to feel loved, seen, and included',
    readingTime: '5 min read',
    publishedAt: 'November 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/Df4lUIevTpT/',
    sections: [
      {
        heading: 'Early patterns don’t disappear overnight',
        paragraphs: [
          'Whether we are supporting a child right now or reflecting on our own adulthood, early emotional experiences leave lasting impressions. Children learn very quickly which feelings are welcomed and which ones they need to hide.',
          'Often, adult reactions like people-pleasing, perfectionism, or shutting down during conflict began as clever ways a younger version of us tried to stay connected and safe.',
        ],
      },
      {
        heading: 'Holding space for children — and ourselves',
        paragraphs: [
          'For children and adolescents, having an adult who listens without rushing to lecture or fix builds lifelong emotional security. For adults, noticing those younger needs with compassion instead of criticism opens the door to gentler choices.',
        ],
      },
    ],
    keyTakeaways: [
      'Children communicate emotional needs through both words and behaviour.',
      'Many adult coping habits started as protective responses in earlier life.',
      'Curiosity and compassion help us respond differently today.',
    ],
  },
  {
    slug: 'watering-the-plant-why-environment-matters',
    title: 'You Can Water a Plant Every Day: Why Environment Matters for Growth',
    excerpt:
      'When you are trying hard to feel better and still feel stuck, it may be time to look at the soil, light, and support around you.',
    category: 'Personal Growth',
    image: '/assets/resources/water-a-plant-growth.jpg',
    imageAlt: 'Editorial graphic about watering a plant every day and wondering why it is not growing',
    readingTime: '3 min read',
    publishedAt: 'December 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/p/DgpLEdbkYUs/',
    sections: [
      {
        heading: 'You are stuck, not broken',
        paragraphs: [
          'It is easy to blame yourself when self-help routines, journals, or willpower alone don’t seem to move the needle. We ask ourselves why we aren’t growing faster, even when we are putting in daily effort.',
          'Just like a plant needs the right light, soil, and space for its roots, human beings need environments where they feel emotionally safe, supported, and understood.',
        ],
      },
      {
        heading: 'Changing the conditions, not shaming yourself',
        paragraphs: [
          'Sometimes growth begins not by pushing harder, but by asking: Where am I constantly depleted? Who around me truly listens? What support have I been trying to do without?',
        ],
      },
    ],
    keyTakeaways: [
      'Struggling in an unsupportive environment does not mean you are broken.',
      'Sustainable growth depends on emotional safety, rest, and the right support.',
      'Compassion creates better conditions for change than self-criticism.',
    ],
  },
  {
    slug: 'check-on-your-funny-friends',
    title: 'A Gentle Reminder: Check On Your Funny Friends',
    excerpt:
      'Why the people who make everyone else laugh or seem "always fine" often carry quiet emotional weight — and how to show up for them.',
    category: 'Emotional Awareness',
    image: '/assets/resources/check-on-funny-friends.jpg',
    imageAlt: 'Notes-style reminder from a therapist to check on your funny friends',
    readingTime: '3 min read',
    publishedAt: 'November 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/p/DgUujKbPJ2j/',
    sections: [
      {
        heading: 'Humour can be both a gift and a shield',
        paragraphs: [
          'Many people who are warm, reliable, and quick with a joke are also used to being the "strong one" in their circle. Because they rarely complain, others naturally assume they are doing okay.',
          'Sometimes, humour is how someone stays connected while keeping heavier feelings tucked away.',
        ],
      },
      {
        heading: 'How to check in meaningfully',
        paragraphs: [
          'A simple message that says, "Hey, you’ve been on my mind — how are you really doing lately, no pressure to be upbeat," can give someone permission to drop the performance for a moment.',
        ],
      },
    ],
    keyTakeaways: [
      'Appearing cheerful or capable does not mean someone isn’t carrying quiet stress.',
      'Low-pressure check-ins signal that someone doesn’t have to perform around you.',
      'Everyone deserves a space where they can be honest, not just strong.',
    ],
  },
  {
    slug: 'you-dont-need-the-perfect-words-to-start-therapy',
    title: 'You Don’t Need the Perfect Words to Start Therapy',
    excerpt:
      'What to expect if you have been thinking about reaching out for counselling, but feel unsure how to explain what you are going through.',
    category: 'Self-Compassion',
    image: '/assets/instagram/relationships-emotional-availability.jpg',
    imageAlt: 'Ishita Jain sharing reflections on emotional openness and connection',
    readingTime: '4 min read',
    publishedAt: 'December 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/p/Da2NdvIxqwW/',
    sections: [
      {
        heading: 'Letting go of the pressure to "present" well',
        paragraphs: [
          'Many people delay reaching out for counselling because they feel they need a neat summary of their problems first. They worry they will ramble, cry, go blank, or not sound "serious enough."',
          'In The Listening Room, you do not have to impress anyone, hide your emotions, or arrive with everything figured out. Showing up confused, overwhelmed, numb, or unsure is completely okay.',
        ],
      },
      {
        heading: 'Making sense of things together',
        paragraphs: [
          'Therapy is not about someone handing you all the answers or trying to "fix" you. It is a collaborative space where you are listened to with patience and care, helping you understand your experiences at your own pace.',
        ],
      },
    ],
    keyTakeaways: [
      'You can start with a simple question or a brief message.',
      'Therapy is about understanding you, not judging or labelling you.',
      'You are allowed to take your time and go at a pace that feels comfortable.',
    ],
  },
  {
    slug: 'building-healthier-self-talk',
    title: 'Moving Away from Constant Self-Criticism: Building Kinder Self-Talk',
    excerpt:
      'How the way we speak to ourselves shapes our emotional resilience, and gentle ways to shift from harsh inner criticism toward grounded self-compassion.',
    category: 'Self-Compassion',
    image: '/assets/brand/you-are-heard-here.jpg',
    imageAlt: 'The Listening Room illustration reading You Are Heard Here',
    readingTime: '4 min read',
    publishedAt: 'December 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/DgphyiyxTnK/',
    sections: [
      {
        heading: 'Noticing the voice inside',
        paragraphs: [
          'Many of us speak to ourselves in ways we would never speak to a friend or a child. When something goes wrong, an automatic inner critic can jump in with labels like "not enough," "too much," or "always failing."',
          'Positive self-talk is not about pretending everything is fine or repeating phrases you do not believe. It is about learning to respond to yourself with fairness and steadiness, especially on difficult days.',
        ],
      },
      {
        heading: 'Practising believable, compassionate shifts',
        paragraphs: [
          'Instead of forcing unrealistic positivity, try shifting from "I always mess this up" to "This felt really hard, and I am still learning how to handle it." Small shifts in language reduce shame and make room for growth.',
        ],
      },
    ],
    keyTakeaways: [
      'Self-talk does not need to be overly cheerful to be supportive — it just needs to be fair and kind.',
      'Noticing self-critical patterns without judging them is often the first step.',
      'Grounded affirmations work best when they feel honest and relatable to your current experience.',
    ],
  },
  {
    slug: 'mens-mental-health-and-emotional-vulnerability',
    title: 'Men’s Mental Health: Making Room for Vulnerability and Asking for Help',
    excerpt:
      'Why social expectations around "holding it all together" make it harder for men to speak up, and why emotional expression is a sign of strength.',
    category: 'Emotional Awareness',
    image: '/assets/instagram/what-therapy-will-be.jpg',
    imageAlt: 'The Listening Room graphic on what therapy with Ishita Jain will and will not be',
    readingTime: '4 min read',
    publishedAt: 'November 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/Df59pVpP2Op/',
    sections: [
      {
        heading: 'The quiet weight of unspoken expectations',
        paragraphs: [
          'From a young age, many boys and men receive subtle or direct messages that emotions like sadness, fear, or overwhelm should be hidden or handled alone. Over time, that silence can turn into irritability, numbness, or burnout.',
          'Experiencing stress, grief, or uncertainty is human — it does not diminish capability or strength.',
        ],
      },
      {
        heading: 'Creating safe spaces to be honest',
        paragraphs: [
          'Reaching out to a trusted friend, family member, or counselling psychologist does not require having all the answers. Having a non-judgemental space to speak openly can relieve the pressure of always appearing composed.',
        ],
      },
    ],
    keyTakeaways: [
      'Vulnerability and asking for support are healthy human skills, not weaknesses.',
      'Emotional distress in men can sometimes show up as exhaustion, withdrawal, or anger.',
      'Everyone deserves a space where they do not have to carry everything in silence.',
    ],
  },
  {
    slug: 'helping-children-feel-understood-beyond-expectations',
    title: 'Helping Children Feel Understood: Beyond Expectations and Labels',
    excerpt:
      'Reflections on parenting, learning differences, and why unconditional acceptance helps children thrive emotionally and developmentally.',
    category: 'Childhood & Parenting',
    image: '/assets/therapist/ishita-jain-collage.jpg',
    imageAlt: 'Collage of Ishita Jain, Counselling Psychologist and Child Therapist',
    readingTime: '5 min read',
    publishedAt: 'November 2026',
    instagramUrl: 'https://www.instagram.com/the.listening.room__/reel/DfrWfGjvmIu/',
    sections: [
      {
        heading: 'When expectations overshadow a child’s inner world',
        paragraphs: [
          'Children often absorb the message that approval depends on grades, compliance, or fitting a narrow mould. When a child struggles with learning differences, big emotions, or attention, comparison and pressure can deepen self-doubt.',
          'Behind behaviour that looks like "not trying" is often a child who feels overwhelmed, misunderstood, or afraid of disappointing the adults they love.',
        ],
      },
      {
        heading: 'Listening with curiosity',
        paragraphs: [
          'Validating a child’s feelings does not mean removing all boundaries; it means letting them know their worth is not conditional on performance. Child-focused counselling can help both children and caregivers build calmer, more understanding communication.',
        ],
      },
    ],
    keyTakeaways: [
      'Children thrive when emotional safety comes before performance expectations.',
      'Learning difficulties and emotional struggles benefit from patience and tailored support.',
      'Listening without judgement helps children develop lifelong emotional regulation.',
    ],
  },
];
