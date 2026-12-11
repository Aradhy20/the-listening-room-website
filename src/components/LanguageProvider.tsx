'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Locale = 'en' | 'hi';

interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    findSupport: string;
    resources: string;
    faqs: string;
    contact: string;
    bookSession: string;
    features: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    finderCta: string;
    note: string;
  };
  footer: {
    practice: string;
    explore: string;
    connect: string;
    disclaimer: string;
  };
  languageNotice: string;
}

const DICTIONARY: Record<Locale, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      findSupport: 'Find Support',
      resources: 'Resources',
      faqs: 'FAQs',
      contact: 'Contact',
      bookSession: 'Book a Session',
      features: 'Platform Demo',
    },
    hero: {
      eyebrow: 'A gentle space for you',
      titleStart: 'You don’t need the perfect words. ',
      titleAccent: 'Just a space to be heard.',
      lead: 'Welcome to The Listening Room — a space where you can pause, feel heard, and begin understanding yourself a little better. Support for children, adolescents, and young adults navigating emotional difficulties, anxiety, stress, overthinking, self-esteem, and personal growth.',
      primaryCta: 'Request a Session',
      secondaryCta: 'Explore Services',
      finderCta: 'Guided Support Finder',
      note: '“A space to be heard, without judgement.”',
    },
    footer: {
      practice: 'Practice',
      explore: 'Explore',
      connect: 'Connect',
      disclaimer:
        'This website shares general educational information and is not an emergency service or crisis intervention helpline. If you or someone you know is in immediate danger, please contact your local emergency services or a verified crisis helpline immediately. Please do not share sensitive clinical histories in a general enquiry form.',
    },
    languageNotice: '',
  },
  hi: {
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'परिचय',
      services: 'सेवाएं',
      findSupport: 'सही सहायता खोजें',
      resources: 'संसाधन',
      faqs: 'सामान्य प्रश्न',
      contact: 'संपर्क',
      bookSession: 'सत्र का अनुरोध करें',
      features: 'डेमो प्लेटफ़ॉर्म',
    },
    hero: {
      eyebrow: 'आपके लिए एक सहज और सुरक्षित स्थान',
      titleStart: 'आपको बिल्कुल सही शब्दों की ज़रूरत नहीं है। ',
      titleAccent: 'बस सुने जाने के लिए एक जगह चाहिए।',
      lead: 'द लिसनिंग रूम में आपका स्वागत है — एक ऐसा स्थान जहाँ आप ठहर सकते हैं, बिना किसी निर्णय के सुने जा सकते हैं, और अपने अनुभवों को बेहतर ढंग से समझना शुरू कर सकते हैं। बच्चों, किशोरों और युवाओं के लिए भावनात्मक कठिनाइयों, चिंता, तनाव और आत्म-सम्मान पर सहयोग।',
      primaryCta: 'सत्र का अनुरोध करें',
      secondaryCta: 'सेवाएं देखें',
      finderCta: 'सहायता गाइड',
      note: '“बिना किसी निर्णय के सुने जाने का स्थान।”',
    },
    footer: {
      practice: 'अभ्यास और सेवाएं',
      explore: 'जानकारी',
      connect: 'संपर्क करें',
      disclaimer:
        'यह वेबसाइट केवल सामान्य शैक्षिक जानकारी प्रदान करती है और यह कोई आपातकालीन या संकट सहायता सेवा नहीं है। यदि आप या आपका कोई परिचित तत्काल संकट में है, तो कृपया तुरंत स्थानीय आपातकालीन सेवाओं या किसी मान्यता प्राप्त हेल्पलाइन से संपर्क करें।',
    },
    languageNotice:
      'हिंदी अनुवाद समीक्षा के लिए प्रारूप (Draft) है — अंतिम प्रकाशन से पहले चिकित्सक द्वारा समीक्षा आवश्यक है।',
  },
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: DICTIONARY.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('tlr-locale');
    if (saved === 'en' || saved === 'hi') {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem('tlr-locale', next);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: DICTIONARY[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
