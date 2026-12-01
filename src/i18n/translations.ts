import type { Lang } from '../data/event';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  common: {
    brand: string;
    masterclass: string;
    earlyBird: string;
    risingTier: string;
    finalCall: string;
    vinnFormula: string;
    martBreakthrough: string;
    ctaMain: string;
    ctaSecondary: string;
    seatsLeft: string;
    waitlist: string;
    priceRises: string;
    soldOut: string;
    close: string;
    backToHome: string;
  };
  nav: {
    program: string;
    schedule: string;
    pricing: string;
    faq: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineAccent: string;
    subheadline: string;
    facts: {
      datesLabel: string;
      venueLabel: string;
      language: string;
      capacity: string;
    };
    liveSeatsLabel: string;
    tierRemainingNote: string;
    earlyBirdEndsIn: string;
    priceEndsInPrefix: string;
    watchStory: string;
    portraitPlaceholderTitle: string;
    portraitPlaceholderCaption: string;
    storyModalTitle: string;
    storyModalSubtitle: string;
    storyVideoPlaceholder: string;
  };
  countdown: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    ended: string;
    classStartsIn: string;
    classStarted: string;
    phnomPenhTime: string;
  };
  proof: {
    eyebrow: string;
    heading: string;
    stats: {
      audienceValue: string;
      audienceLabel: string;
      viewsValue: string;
      viewsLabel: string;
      sharesValue: string;
      sharesLabel: string;
      branchesValue: string;
      branchesLabel: string;
    };
    videoEmbedLabel: string;
    videoEmbedNote: string;
    verifiedCaption: string;
    studentResultsHeading: string;
  };
  features: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: {
      vinnFormula: { title: string; description: string };
      learnToOwn: { title: string; description: string };
      learnToOperate: { title: string; description: string };
      followersToFranchise: { title: string; description: string };
    };
  };
  schedule: {
    eyebrow: string;
    heading: string;
    dayPrefix: string;
    ctaBook: string;
    days: Record<
      string,
      {
        theme: string;
        title: string;
        bullets: string[];
      }
    >;
  };
  audience: {
    eyebrow: string;
    heading: string;
    forYouTitle: string;
    forYouItems: string[];
    notForYouTitle: string;
    notForYouItems: string[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    statusLabels: {
      active: string;
      next: string;
      locked: string;
      sold_out: string;
      expired: string;
    };
    seatsUnit: string;
    soldOutBanner: string;
    priceRiseRule: string;
    priceAtMaxTier: string;
    includesLabel: string;
    entryClass: {
      tag: string;
      title: string;
      subtitle: string;
      includes: string[];
      ctaPrefix: string;
    };
    breakthroughClass: {
      badge: string;
      tag: string;
      title: string;
      subtitle: string;
      includes: string[];
      ctaPrefix: string;
    };
  };
  bonuses: {
    eyebrow: string;
    heading: string;
    imagePlaceholderLabel: string;
    items: Record<
      string,
      {
        label: string;
        title: string;
        description: string;
      }
    >;
  };
  about: {
    eyebrow: string;
    heading: string;
    vinnRole: string;
    vinnBio: string;
    vinnPhotoPlaceholder: string;
    followFacebook: string;
    followTikTok: string;
    presentedBy: string;
    kltureDescription: string;
    kltureLogoPlaceholder: string;
  };
  register: {
    eyebrow: string;
    heading: string;
    waitlistHeading: string;
    liveSummary: string;
    waitlistSummary: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      telegram: string;
      telegramPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      optionalTag: string;
      classChoice: string;
      entryOptionTitle: string;
      breakthroughOptionTitle: string;
      businessStage: string;
      businessStagePlaceholder: string;
      businessStages: {
        planning: string;
        ownBusiness: string;
        ownRetail: string;
        wantFranchise: string;
      };
      goal: string;
      goalPlaceholder: string;
      preferredLanguage: string;
      languages: {
        km: string;
        en: string;
        zh: string;
      };
      consentPrefix: string;
      termsLink: string;
      andWord: string;
      privacyLink: string;
    };
    submitPrefix: string;
    submitWaitlist: string;
    noPaymentNote: string;
    waitlistNote: string;
    errors: {
      fullNameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      telegramRequired: string;
      telegramInvalid: string;
      emailInvalid: string;
      businessStageRequired: string;
      consentRequired: string;
    };
    success: {
      titlePrefix: string;
      waitlistTitlePrefix: string;
      subtitle: string;
      waitlistSubtitle: string;
      stepsTitle: string;
      steps: string[];
      joinTelegram: string;
      selectedSummaryLabel: string;
    };
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: Array<{ q: string; a: string }>;
  };
  finalCta: {
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
  };
  footer: {
    organizedBy: string;
    contactLabel: string;
    terms: string;
    privacy: string;
    disclaimer: string;
    smallPrint: string;
    copyright: string;
  };
  stickyMobile: {
    reserveShort: string;
    waitlistShort: string;
  };
  legal: {
    governingLawLabel: string;
    governingLawValue: string;
    operatorLabel: string;
    operatorValue: string;
    terms: { title: string; updated: string; sections: Array<{ heading: string; body: string }> };
    privacy: { title: string; updated: string; sections: Array<{ heading: string; body: string }> };
    disclaimer: { title: string; updated: string; sections: Array<{ heading: string; body: string }> };
  };
}

export const translations: Record<Lang, TranslationDictionary> = {
  en: {
    meta: {
      title: 'VINN x KLTURE.ACADEMY — From Followers to Franchise Masterclass',
      description:
        'A multi-day, in-person masterclass taught entirely by Vinn, founder of VinMart Cambodia. Learn how she turned 2.06M followers into real stores.',
    },
    common: {
      brand: 'VINN x KLTURE.ACADEMY',
      masterclass: 'Masterclass',
      earlyBird: 'Early Bird',
      risingTier: 'Rising Tier',
      finalCall: 'Final Call',
      vinnFormula: 'Vinn Formula',
      martBreakthrough: 'Mart Breakthrough',
      ctaMain: 'Reserve My Seat',
      ctaSecondary: 'Register Now',
      seatsLeft: 'seats left',
      waitlist: 'Join the Waitlist',
      priceRises: 'Price rises in',
      soldOut: 'Sold Out',
      close: 'Close',
      backToHome: 'Back to Masterclass',
    },
    nav: {
      program: 'Program',
      schedule: 'Schedule',
      pricing: 'Pricing',
      faq: 'FAQ',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      kicker: 'KLTURE.ACADEMY MASTERCLASS',
      headlinePrefix: 'FROM FOLLOWERS TO ',
      headlineAccent: 'FRANCHISE',
      subheadline:
        'A multi-day, in-person masterclass taught entirely by Vinn, founder of VinMart Cambodia. Learn how she turned 2.06M followers into real stores — and how you can own and operate yours before spending thousands from scratch.',
      facts: {
        datesLabel: '[[EVENT_DATES]]',
        venueLabel: '[[VENUE, Phnom Penh]]',
        language: 'Taught in Khmer',
        capacity: 'Limited to 100 seats',
      },
      liveSeatsLabel: 'LIVE SEATS',
      tierRemainingNote: 'Early Bird seats left in this tier',
      earlyBirdEndsIn: 'Early Bird price ends in',
      priceEndsInPrefix: 'price ends in',
      watchStory: "Watch Vinn's Story",
      portraitPlaceholderTitle: '[Vinn photo]',
      portraitPlaceholderCaption: 'Founder of VinMart Cambodia',
      storyModalTitle: "Watch Vinn's Story",
      storyModalSubtitle: 'How 2.06M followers turned into physical retail branches in one year.',
      storyVideoPlaceholder: '[Video Embed Placeholder: Vinn Story Introduction]',
    },
    countdown: {
      days: 'Days',
      hours: 'Hrs',
      minutes: 'Min',
      seconds: 'Sec',
      ended: 'Tier window closed',
      classStartsIn: 'Class starts in',
      classStarted: 'Masterclass is in session',
      phnomPenhTime: '16 Jan 2027 · 09:00 ICT',
    },
    proof: {
      eyebrow: 'Verified Track Record',
      heading: 'The Numbers Behind Vinn',
      stats: {
        audienceValue: '2.06M',
        audienceLabel: 'Total audience (1.1M Facebook + 960K TikTok)',
        viewsValue: '1.8M',
        viewsLabel: 'Views on a single reply video',
        sharesValue: '8,361',
        sharesLabel: 'Shares on that same video, which drove franchise interest',
        branchesValue: 'Multiple branches',
        branchesLabel: 'Physical stores opened in about 1 year',
      },
      videoEmbedLabel: '[Embed: the 1.8M-view reply video]',
      videoEmbedNote: 'Original reply video that turned audience comments into franchise inquiries',
      verifiedCaption: 'Numbers verified with VinMart, [[VERIFICATION_DATE]].',
      studentResultsHeading: 'Student Results',
    },
    features: {
      eyebrow: 'Curriculum Core',
      heading: "What You'll Learn From Vinn",
      intro:
        'This is not theory. Vinn teaches the exact sequence she used: answer real questions in public, let the replies carry the story, turn attention into customers, then turn customers into stores.',
      items: {
        vinnFormula: {
          title: 'The Vinn Formula',
          description:
            'Her comment-to-content-to-funnel method, named and broken down step by step.',
        },
        learnToOwn: {
          title: 'Learn to Own',
          description:
            'What it really takes to own a mart business, before you spend thousands.',
        },
        learnToOperate: {
          title: 'Learn to Operate',
          description:
            'Running the store day to day: products, suppliers, staff, margins.',
        },
        followersToFranchise: {
          title: 'Followers to Franchise',
          description:
            'How an audience becomes franchise demand, and what comes next.',
        },
      },
    },
    schedule: {
      eyebrow: 'Multi-Day Agenda',
      heading: 'How the Masterclass Runs',
      dayPrefix: 'Day',
      ctaBook: 'Book My Seat',
      days: {
        day1: {
          theme: 'FOLLOWERS',
          title: 'The Vinn Formula',
          bullets: [
            'How a single reply video reached 1.8M views and 8,361 shares without paid hype.',
            'Building a comment-to-content-to-funnel engine that attracts real buyers.',
            'Turning online attention into trust that converts into store foot traffic.',
          ],
        },
        day2: {
          theme: 'FIRST MART',
          title: 'From Zero to Your First Mart',
          bullets: [
            'Learn to own: capital allocation, lease checks, and avoiding costly setup mistakes.',
            'Learn to operate: sourcing Khmer-made and retail products, suppliers, and staff.',
            'Daily store unit economics, stock flow, and protecting retail margins.',
          ],
        },
        day3: {
          theme: 'FRANCHISE',
          title: 'From One Store to Many',
          bullets: [
            'Standardizing store operations so your model can expand beyond one branch.',
            'How public storytelling creates inbound franchise partner demand.',
            'Mapping your concrete 30-day execution plan after leaving the room.',
          ],
        },
      },
    },
    audience: {
      eyebrow: 'Clarity Before You Register',
      heading: "Who This Masterclass Is Built For",
      forYouTitle: 'This is for you if…',
      forYouItems: [
        'You own a business or startup and want to grow beyond online',
        'You want to open a mart or retail store and avoid expensive mistakes',
        "You have an audience but it doesn't pay rent yet",
        "You're considering a franchise and want to see the model from the inside",
      ],
      notForYouTitle: 'This is NOT for you if…',
      notForYouItems: [
        'You want a get-rich-quick shortcut',
        "You're not ready to invest time and money in a real business",
        'You only want free content',
      ],
    },
    pricing: {
      eyebrow: 'Seat Tiers & Availability',
      heading: 'Choose Your Class',
      subtitle:
        'Each class has strictly capped capacity and stepped pricing tiers. Your price locks when you register.',
      statusLabels: {
        active: 'ACTIVE',
        next: 'NEXT',
        locked: 'LOCKED',
        sold_out: 'SOLD OUT',
        expired: 'CLOSED',
      },
      seatsUnit: 'seats',
      soldOutBanner: 'Sold Out — Join the Waitlist for the next class',
      priceRiseRule:
        'Price rises to ${nextPrice} when {tierName} seats run out or the timer ends — whichever comes first.',
      priceAtMaxTier: 'Final pricing tier is active until all remaining seats are filled.',
      includesLabel: 'Includes',
      entryClass: {
        tag: 'ENTRY CLASS',
        title: 'From Zero to Your First Mart',
        subtitle: 'In-person masterclass with Vinn · 100 seats per class',
        includes: [
          'Full masterclass access',
          'Vinn Formula workbook / handout',
          'Certificate of completion',
          '[[EXTRA_INCLUDES]]',
        ],
        ctaPrefix: 'Reserve Entry Seat',
      },
      breakthroughClass: {
        badge: 'FRANCHISE-QUALIFIED TRACK',
        tag: 'FOLLOWING CLASS',
        title: 'Mart Breakthrough: Break Down Your Mart Business Plan',
        subtitle: 'For Entry Class graduates who want hands-on help · only 30 seats per class',
        includes: [
          'A detailed breakdown of your own mart business plan, using the handout from the team',
          'A 30-day action plan with follow-up support',
          'A 1-hour one-to-one consultation with Vinn on your business plan',
          'A path to a VinMart franchise conversation for qualified students',
        ],
        ctaPrefix: 'Reserve Breakthrough Seat',
      },
    },
    bonuses: {
      eyebrow: 'Registration Materials',
      heading: 'Included When You Register',
      imagePlaceholderLabel: '[Bonus Material Preview]',
      items: {
        bonus1: {
          label: 'Bonus 01',
          title: 'The Vinn Formula Playbook',
          description:
            'Her step-by-step comment-to-content-to-funnel sequence in print/PDF.',
        },
        bonus2: {
          label: 'Bonus 02',
          title: 'Mart Starter Checklist',
          description:
            'What to check before signing a lease, choosing suppliers or hiring staff.',
        },
      },
    },
    about: {
      eyebrow: 'Instructor & Organizer',
      heading: 'Meet Your Teacher',
      vinnRole: 'Founder of VinMart Cambodia',
      vinnBio:
        'Founder of VinMart Cambodia and champion of Khmer-made products. Vinn grew an audience of 2.06M followers across Facebook and TikTok and turned that attention into multiple physical store branches in about one year.',
      vinnPhotoPlaceholder: '[Vinn portrait photo]',
      followFacebook: 'Facebook',
      followTikTok: 'TikTok',
      presentedBy: 'Presented by KLTURE.ACADEMY',
      kltureDescription:
        'The training arm of KLTURE.MEDIA, building personal brands and the businesses behind them.',
      kltureLogoPlaceholder: '[KLTURE.ACADEMY Logo]',
    },
    register: {
      eyebrow: 'On-Page Registration',
      heading: 'Reserve Your Seat',
      waitlistHeading: 'Join the Waitlist',
      liveSummary: '{className} · ${price} ({tierName}) · {seats} {seatsLeft}',
      waitlistSummary: '{className} · Sold Out — Waitlist open for the next cohort',
      fields: {
        fullName: 'Full name',
        fullNamePlaceholder: 'Enter your full name',
        phone: 'Phone number',
        phonePlaceholder: '12 345 678',
        telegram: 'Telegram username',
        telegramPlaceholder: '@username',
        email: 'Email',
        emailPlaceholder: 'you@company.com',
        optionalTag: 'Optional',
        classChoice: 'Select your class',
        entryOptionTitle: 'Entry Class — From Zero to Your First Mart',
        breakthroughOptionTitle: 'Mart Breakthrough — Break Down Your Mart Business Plan',
        businessStage: 'Business stage',
        businessStagePlaceholder: 'Select your current stage',
        businessStages: {
          planning: 'Planning to start',
          ownBusiness: 'I own a business',
          ownRetail: 'I own a retail store',
          wantFranchise: 'I want a franchise',
        },
        goal: 'What do you most want to learn?',
        goalPlaceholder: 'Share your business goal or current challenge (optional)',
        preferredLanguage: 'Preferred language',
        languages: {
          km: 'ខ្មែរ (Khmer)',
          en: 'English',
          zh: '中文 (Chinese)',
        },
        consentPrefix: 'I agree to be contacted about this masterclass and accept the ',
        termsLink: 'Terms & Conditions',
        andWord: ' and ',
        privacyLink: 'Privacy Policy',
      },
      submitPrefix: 'Reserve My Seat',
      submitWaitlist: 'Join the Waitlist',
      noPaymentNote:
        'No payment today. Our team will contact you on Telegram within 24 hours to confirm your seat and payment. Your price is locked when you register.',
      waitlistNote:
        'No payment today. Joining the waitlist gives you priority notice on Telegram when the next class opens.',
      errors: {
        fullNameRequired: 'Please enter your full name.',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
        telegramRequired: 'Please enter your Telegram username.',
        telegramInvalid: 'Telegram username must start with @ (e.g. @yourname).',
        emailInvalid: 'Please enter a valid email address.',
        businessStageRequired: 'Please select your business stage.',
        consentRequired: 'Please accept the Terms & Privacy Policy to continue.',
      },
      success: {
        titlePrefix: "You're on the list,",
        waitlistTitlePrefix: "You're on the waitlist,",
        subtitle:
          'Your seat reservation request is recorded and your current tier price is locked.',
        waitlistSubtitle:
          'Your waitlist request is recorded. Our team will notify you on Telegram first when seats open.',
        stepsTitle: 'What happens next',
        steps: [
          '1. We message you on Telegram within 24 hours',
          '2. Confirm payment',
          '3. Receive your seat confirmation',
        ],
        joinTelegram: 'Join our Telegram channel',
        selectedSummaryLabel: 'Reserved selection',
      },
    },
    faq: {
      eyebrow: 'Common Questions',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is this online or in person?',
          a: 'In person, in Phnom Penh, at [[VENUE]].',
        },
        {
          q: 'What language is it taught in?',
          a: 'Khmer. [[Translation/notes support if offered]].',
        },
        {
          q: 'How do I pay?',
          a: 'Our team confirms your seat on Telegram and shares payment options ([[PAYMENT_METHODS e.g. ABA / bank transfer]]).',
        },
        {
          q: 'What if the price goes up after I register?',
          a: 'Your price is locked at the tier active when you registered, if you complete payment within [[48 hours]].',
        },
        {
          q: 'Can I get a refund?',
          a: '[[REFUND_POLICY]]',
        },
        {
          q: 'Do I need an existing business?',
          a: 'No. The Entry Class is built for people planning their first store as well as current owners.',
        },
        {
          q: 'What is Mart Breakthrough?',
          a: 'The follow-up class for graduates who want their own business plan broken down, plus a 30-day action plan and a 1-on-1 with Vinn.',
        },
        {
          q: 'Is income guaranteed?',
          a: 'No. Results depend on your effort, capital, location and market. Vinn shares what worked for her.',
        },
      ],
    },
    finalCta: {
      headlineBefore: 'Your followers can become your ',
      headlineAccent: 'first store',
      headlineAfter: '.',
    },
    footer: {
      organizedBy: 'Organized by KLTURE.ACADEMY in partnership with VinMart Cambodia',
      contactLabel: 'Contact',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      disclaimer: 'Disclaimer',
      smallPrint: "Results shown are Vinn's own and are not a guarantee of your results.",
      copyright: '© 2027 KLTURE.ACADEMY. All rights reserved.',
    },
    stickyMobile: {
      reserveShort: 'Reserve',
      waitlistShort: 'Waitlist',
    },
    legal: {
      governingLawLabel: 'Governing Law',
      governingLawValue: 'Kingdom of Cambodia',
      operatorLabel: 'Operator',
      operatorValue: 'KLTURE.ACADEMY (training arm of KLTURE.MEDIA)',
      terms: {
        title: 'Terms & Conditions',
        updated: 'Last updated: 2027',
        sections: [
          {
            heading: '1. Event Operator & Registration',
            body: 'This Masterclass ("VINN x KLTURE.ACADEMY — From Followers to Franchise") is operated by KLTURE.ACADEMY in partnership with VinMart Cambodia. Submitting the registration form reserves your spot under the active pricing tier pending payment confirmation within [[48 hours]].',
          },
          {
            heading: '2. Payment & Seat Confirmation',
            body: 'No payment is collected online during initial registration. Our team contacts registrants via Telegram to verify seat availability and share official payment methods ([[PAYMENT_METHODS e.g. ABA / bank transfer]]). Seats are finalized only upon confirmed payment.',
          },
          {
            heading: '3. Cancellations & Refunds',
            body: 'Refunds, seat transfers, and rescheduling are governed by the event refund terms: [[REFUND_POLICY]].',
          },
          {
            heading: '4. Governing Law',
            body: 'These Terms & Conditions are governed by and construed in accordance with the laws of the Kingdom of Cambodia.',
          },
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: 2027',
        sections: [
          {
            heading: '1. Data Controller',
            body: 'KLTURE.ACADEMY collects and processes registration details (full name, phone number, Telegram username, optional email, business stage, and UTM referral attribution) solely to manage your Masterclass seat reservation and event communications.',
          },
          {
            heading: '2. How We Use Your Information',
            body: 'Your contact details are used by the KLTURE.ACADEMY team to contact you on Telegram or phone regarding seat confirmation, payment instructions, venue details in Phnom Penh, and post-class follow-up.',
          },
          {
            heading: '3. Analytics & Pixels',
            body: 'This site may use Meta Pixel and TikTok Pixel measurement scripts when configured to evaluate advertising effectiveness. We do not sell your personal data to third parties.',
          },
          {
            heading: '4. Governing Law & Contact',
            body: 'This Privacy Policy is governed by the laws of the Kingdom of Cambodia. For privacy requests, contact KLTURE.ACADEMY at zell@klture.media, (+855) 17686682 + Telegram, or (+855) 10686682 + Whatsapp.',
          },
        ],
      },
      disclaimer: {
        title: 'Earnings & Business Disclaimer',
        updated: 'Last updated: 2027',
        sections: [
          {
            heading: '1. No Guaranteed Results',
            body: "All figures presented on this website—including audience counts (2.06M), video views (1.8M), shares (8,361), and store branch openings—represent Vinn's and VinMart Cambodia's actual historical results. They are not a promise or guarantee of your future revenue, profit, or store performance.",
          },
          {
            heading: '2. Individual Responsibility',
            body: 'Retail and franchise outcomes depend on your capital, location, execution, team management, and market conditions. KLTURE.ACADEMY provides educational training and does not offer financial, legal, or investment guarantees.',
          },
          {
            heading: '3. Governing Law',
            body: 'This Disclaimer is operated by KLTURE.ACADEMY and governed by the laws of the Kingdom of Cambodia.',
          },
        ],
      },
    },
  },
  km: {
    meta: {
      title: 'VINN x KLTURE.ACADEMY — ពីអ្នកតាមដាន ទៅជាហ្វ្រង់ឆាយ Masterclass', // REVIEW
      description:
        'វគ្គសិក្សា Masterclass ផ្ទាល់ច្រើនថ្ងៃ បង្រៀនដោយអ្នកស្រី Vinn ស្ថាបនិក VinMart Cambodia។ រៀនពីវិធីប្រែក្លាយអ្នកតាមដាន 2.06M ទៅជាហាងពិតប្រាកដ និងហ្វ្រង់ឆាយ។', // REVIEW
    },
    common: {
      brand: 'VINN x KLTURE.ACADEMY',
      masterclass: 'Masterclass',
      earlyBird: 'Early Bird',
      risingTier: 'Rising Tier',
      finalCall: 'Final Call',
      vinnFormula: 'Vinn Formula',
      martBreakthrough: 'Mart Breakthrough',
      ctaMain: 'កក់កៅអីរបស់ខ្ញុំ',
      ctaSecondary: 'ចុះឈ្មោះឥឡូវនេះ',
      seatsLeft: 'កៅអីនៅសល់',
      waitlist: 'ចុះឈ្មោះរង់ចាំ',
      priceRises: 'តម្លៃនឹងឡើងក្នុងរយៈពេល',
      soldOut: 'អស់កៅអីហើយ',
      close: 'បិទ', // REVIEW
      backToHome: 'ត្រឡប់ទៅទំព័រដើម', // REVIEW
    },
    nav: {
      program: 'កម្មវិធីសិក្សា', // REVIEW
      schedule: 'កាលវិភាគ', // REVIEW
      pricing: 'តម្លៃ', // REVIEW
      faq: 'សំណួរញឹកញាប់', // REVIEW
      menuOpen: 'បើកម៉ឺនុយ', // REVIEW
      menuClose: 'បិទម៉ឺនុយ', // REVIEW
    },
    hero: {
      kicker: 'KLTURE.ACADEMY Masterclass', // REVIEW
      headlinePrefix: 'ពីអ្នកតាមដាន ទៅជា', // REVIEW
      headlineAccent: 'ហ្វ្រង់ឆាយ', // REVIEW
      subheadline:
        'វគ្គសិក្សា Masterclass ផ្ទាល់ច្រើនថ្ងៃ បង្រៀនដោយអ្នកស្រី Vinn ស្ថាបនិក VinMart Cambodia ដោយផ្ទាល់។ រៀនពីរបៀបដែលគាត់ប្រែក្លាយអ្នកតាមដាន 2.06M ទៅជាសាខាហាងពិតប្រាកដ និងរបៀបដែលអ្នកអាចធ្វើជាម្ចាស់ និងគ្រប់គ្រងហាងដោយខ្លួនឯង មុននឹងចំណាយរាប់ពាន់ដុល្លារចាប់ពីសូន្យ។', // REVIEW
      facts: {
        datesLabel: '[[EVENT_DATES]]',
        venueLabel: '[[VENUE, Phnom Penh]]',
        language: 'បង្រៀនជាភាសាខ្មែរ', // REVIEW
        capacity: 'កំណត់ត្រឹម ១០០ កៅអី', // REVIEW
      },
      liveSeatsLabel: 'LIVE SEATS',
      tierRemainingNote: 'កៅអី Early Bird នៅសល់ក្នុងជុំនេះ', // REVIEW
      earlyBirdEndsIn: 'តម្លៃ Early Bird នឹងបញ្ចប់ក្នុងរយៈពេល', // REVIEW
      priceEndsInPrefix: 'តម្លៃនឹងបញ្ចប់ក្នុងរយៈពេល', // REVIEW
      watchStory: 'ទស្សនារឿងរ៉ាវរបស់ Vinn', // REVIEW
      portraitPlaceholderTitle: '[រូបភាព Vinn]', // REVIEW
      portraitPlaceholderCaption: 'ស្ថាបនិក VinMart Cambodia', // REVIEW
      storyModalTitle: 'ទស្សនារឿងរ៉ាវរបស់ Vinn', // REVIEW
      storyModalSubtitle: 'របៀបប្រែក្លាយអ្នកតាមដាន 2.06M ទៅជាសាខាហាងជាក់ស្តែងក្នុងរយៈពេលប្រហែល ១ ឆ្នាំ។', // REVIEW
      storyVideoPlaceholder: '[ទីតាំងដាក់វីដេអូ៖ ការណែនាំរឿងរ៉ាវរបស់ Vinn]', // REVIEW
    },
    countdown: {
      days: 'ថ្ងៃ', // REVIEW
      hours: 'ម៉ោង', // REVIEW
      minutes: 'នាទី', // REVIEW
      seconds: 'វិនាទី', // REVIEW
      ended: 'រយៈពេលជុំនេះបានបញ្ចប់', // REVIEW
      classStartsIn: 'ថ្នាក់រៀននឹងចាប់ផ្តើមក្នុងរយៈពេល', // REVIEW
      classStarted: 'វគ្គ Masterclass កំពុងដំណើរការ', // REVIEW
      phnomPenhTime: '១៦ មករា ២០២៧ · ០៩:០០ ICT', // REVIEW
    },
    proof: {
      eyebrow: 'លទ្ធផលជាក់ស្តែង', // REVIEW
      heading: 'តួលេខពិតនៅពីក្រោយ Vinn', // REVIEW
      stats: {
        audienceValue: '2.06M',
        audienceLabel: 'អ្នកតាមដានសរុប (1.1M Facebook + 960K TikTok)', // REVIEW
        viewsValue: '1.8M',
        viewsLabel: 'ចំនួនអ្នកទស្សនាលើវីដេអូឆ្លើយតបតែមួយ', // REVIEW
        sharesValue: '8,361',
        sharesLabel: 'ចំនួនចែករំលែកលើវីដេអូនោះ ដែលនាំឱ្យមានចំណាប់អារម្មណ៍ហ្វ្រង់ឆាយ', // REVIEW
        branchesValue: 'Multiple branches',
        branchesLabel: 'សាខាហាងជាក់ស្តែងដែលបានបើកក្នុងរយៈពេលប្រហែល ១ ឆ្នាំ', // REVIEW
      },
      videoEmbedLabel: '[បង្កប់វីដេអូ៖ វីដេអូឆ្លើយតបដែលមានអ្នកមើល 1.8M]', // REVIEW
      videoEmbedNote: 'វីដេអូឆ្លើយតបដើម ដែលប្រែក្លាយមតិយោបល់អ្នកតាមដានទៅជាការសាកសួរហ្វ្រង់ឆាយ', // REVIEW
      verifiedCaption: 'តួលេខត្រូវបានផ្ទៀងផ្ទាត់ជាមួយ VinMart, [[VERIFICATION_DATE]]។', // REVIEW
      studentResultsHeading: 'លទ្ធផលសិក្ខាកាម', // REVIEW
    },
    features: {
      eyebrow: 'ខ្លឹមសារស្នូល', // REVIEW
      heading: 'អ្វីដែលអ្នកនឹងរៀនពី Vinn', // REVIEW
      intro:
        'នេះមិនមែនជាទ្រឹស្តីទេ។ Vinn បង្រៀនលំដាប់លំដោយពិតប្រាកដដែលគាត់បានប្រើ៖ ឆ្លើយសំណួរពិតជាសាធារណៈ ទុកឱ្យការឆ្លើយតបនាំសាច់រឿង ប្រែក្លាយការចាប់អារម្មណ៍ទៅជាអតិថិជន រួចប្រែក្លាយអតិថិជនទៅជាហាង។', // REVIEW
      items: {
        vinnFormula: {
          title: 'Vinn Formula',
          description:
            'វិធីសាស្ត្រពីមតិយោបល់ទៅជាមាតិកា និងប្រព័ន្ធលក់ (comment-to-content-to-funnel) ដែលបកស្រាយជាជំហានៗ។', // REVIEW
        },
        learnToOwn: {
          title: 'រៀនដើម្បីធ្វើជាម្ចាស់', // REVIEW
          description:
            'អ្វីដែលត្រូវការពិតប្រាកដដើម្បីធ្វើជាម្ចាស់អាជីវកម្មម៉ាត មុនពេលអ្នកចំណាយប្រាក់រាប់ពាន់ដុល្លារ។', // REVIEW
        },
        learnToOperate: {
          title: 'រៀនដើម្បីប្រតិបត្តិការ', // REVIEW
          description:
            'ការគ្រប់គ្រងហាងប្រចាំថ្ងៃ៖ ផលិតផល អ្នកផ្គត់ផ្គង់ បុគ្គលិក និងប្រាក់ចំណេញ។', // REVIEW
        },
        followersToFranchise: {
          title: 'ពីអ្នកតាមដាន ទៅជាហ្វ្រង់ឆាយ', // REVIEW
          description:
            'របៀបដែលអ្នកតាមដានក្លាយជាតម្រូវការហ្វ្រង់ឆាយ និងជំហានបន្ទាប់ដែលត្រូវដើរ។', // REVIEW
        },
      },
    },
    schedule: {
      eyebrow: 'កម្មវិធីសិក្សាច្រើនថ្ងៃ', // REVIEW
      heading: 'របៀបដែល Masterclass ដំណើរការ', // REVIEW
      dayPrefix: 'ថ្ងៃទី', // REVIEW
      ctaBook: 'កក់កៅអីរបស់ខ្ញុំ',
      days: {
        day1: {
          theme: 'FOLLOWERS', // REVIEW
          title: 'Vinn Formula',
          bullets: [
            'របៀបដែលវីដេអូឆ្លើយតបមួយឈានដល់ 1.8M views និង 8,361 shares។', // REVIEW
            'ការបង្កើតប្រព័ន្ធ comment-to-content-to-funnel ដែលទាក់ទាញអ្នកទិញពិត។', // REVIEW
            'ការប្រែក្លាយការចាប់អារម្មណ៍លើអនឡាញទៅជាទំនុកចិត្ត និងភ្ញៀវចូលហាង។', // REVIEW
          ],
        },
        day2: {
          theme: 'FIRST MART', // REVIEW
          title: 'ពីសូន្យ ទៅជាម៉ាតដំបូងរបស់អ្នក', // REVIEW
          bullets: [
            'រៀនធ្វើជាម្ចាស់៖ ការរៀបចំដើមទុន ការត្រួតពិនិត្យកិច្ចសន្យាជួល និងជៀសវាងកំហុសថ្លៃៗ។', // REVIEW
            'រៀនប្រតិបត្តិការ៖ ការជ្រើសរើសផលិតផលខ្មែរ និងទំនិញលក់រាយ អ្នកផ្គត់ផ្គង់ និងបុគ្គលិក។', // REVIEW
            'ការគណនាប្រាក់ចំណេញប្រចាំថ្ងៃ ការគ្រប់គ្រងស្តុក និងការរក្សាអត្រាចំណេញហាង។', // REVIEW
          ],
        },
        day3: {
          theme: 'FRANCHISE', // REVIEW
          title: 'ពីហាងមួយ ទៅជាសាខាច្រើន', // REVIEW
          bullets: [
            'ការរៀបចំស្តង់ដារប្រតិបត្តិការហាង ដើម្បីអាចពង្រីកសាខាបន្ថែម។', // REVIEW
            'របៀបដែលការចែករំលែករឿងរ៉ាវជាសាធារណៈបង្កើតតម្រូវការដៃគូហ្វ្រង់ឆាយ។', // REVIEW
            'ការកសាងផែនការសកម្មភាពរយៈពេល ៣០ ថ្ងៃបន្ទាប់របស់អ្នក។', // REVIEW
          ],
        },
      },
    },
    audience: {
      eyebrow: 'ភាពច្បាស់លាស់មុនចុះឈ្មោះ', // REVIEW
      heading: 'តើវគ្គនេះស័ក្តិសមសម្រាប់អ្នកណា?', // REVIEW
      forYouTitle: 'វគ្គនេះសម្រាប់អ្នក ប្រសិនបើ…', // REVIEW
      forYouItems: [
        'អ្នកជាម្ចាស់អាជីវកម្ម ឬ Startup ហើយចង់ពង្រីកឱ្យលើសពីអនឡាញ', // REVIEW
        'អ្នកចង់បើកម៉ាត ឬហាងលក់រាយ ហើយចង់ជៀសវាងកំហុសដែលខាតបង់ធំ', // REVIEW
        'អ្នកមានអ្នកតាមដានរួចហើយ ប៉ុន្តែមិនទាន់អាចបង្កើតចំណូលទប់ថ្លៃជួលហាងបាននៅឡើយ', // REVIEW
        'អ្នកកំពុងពិចារណាលើហ្វ្រង់ឆាយ ហើយចង់ឃើញគំរូអាជីវកម្មពីខាងក្នុង', // REVIEW
      ],
      notForYouTitle: 'វគ្គនេះមិនមែនសម្រាប់អ្នកទេ ប្រសិនបើ…', // REVIEW
      notForYouItems: [
        'អ្នកចង់បានផ្លូវកាត់ក្លាយជាអ្នកមានលឿនៗ', // REVIEW
        'អ្នកមិនទាន់ត្រៀមខ្លួនវិនិយោគពេលវេលា និងថវិកាក្នុងអាជីវកម្មពិតប្រាកដ', // REVIEW
        'អ្នកគ្រាន់តែចង់បានមាតិកាឥតគិតថ្លៃប៉ុណ្ណោះ', // REVIEW
      ],
    },
    pricing: {
      eyebrow: 'តម្លៃតាមជុំ និងចំនួនកៅអី', // REVIEW
      heading: 'ជ្រើសរើសថ្នាក់រៀនរបស់អ្នក', // REVIEW
      subtitle:
        'ថ្នាក់នីមួយៗមានចំនួនកៅអីកំណត់ច្បាស់លាស់ និងឡើងថ្លៃតាមដំណាក់កាល។ តម្លៃរបស់អ្នកត្រូវបានរក្សាទុកនៅពេលចុះឈ្មោះ។', // REVIEW
      statusLabels: {
        active: 'កំពុងបើក', // REVIEW
        next: 'បន្ទាប់', // REVIEW
        locked: 'បិទបណ្ដោះអាសន្ន', // REVIEW
        sold_out: 'អស់កៅអីហើយ',
        expired: 'បានបិទ', // REVIEW
      },
      seatsUnit: 'កៅអី', // REVIEW
      soldOutBanner: 'អស់កៅអីហើយ — ចុះឈ្មោះរង់ចាំសម្រាប់វគ្គបន្ទាប់', // REVIEW
      priceRiseRule:
        'តម្លៃនឹងឡើងទៅ ${nextPrice} នៅពេលកៅអី {tierName} អស់ ឬពេលម៉ោងកំណត់បញ្ចប់ — មួយណាដល់មុន។', // REVIEW
      priceAtMaxTier: 'ជុំតម្លៃចុងក្រោយកំពុងបើក រហូតដល់អស់កៅអីដែលនៅសល់។', // REVIEW
      includesLabel: 'រួមបញ្ចូល', // REVIEW
      entryClass: {
        tag: 'ENTRY CLASS', // REVIEW
        title: 'ពីសូន្យ ទៅជាម៉ាតដំបូងរបស់អ្នក', // REVIEW
        subtitle: 'វគ្គសិក្សា Masterclass ផ្ទាល់ជាមួយ Vinn · ១០០ កៅអីក្នុងមួយថ្នាក់', // REVIEW
        includes: [
          'សិទ្ធិចូលរៀន Masterclass ពេញលេញ', // REVIEW
          'សៀវភៅការងារ / ឯកសារ Vinn Formula', // REVIEW
          'វិញ្ញាបនបត្របញ្ជាក់ការសិក្សា', // REVIEW
          '[[EXTRA_INCLUDES]]',
        ],
        ctaPrefix: 'កក់កៅអី Entry Class', // REVIEW
      },
      breakthroughClass: {
        badge: 'FRANCHISE-QUALIFIED TRACK', // REVIEW
        tag: 'ថ្នាក់បន្តបន្ទាប់', // REVIEW
        title: 'Mart Breakthrough: បំបែកផែនការអាជីវកម្មម៉ាតរបស់អ្នក', // REVIEW
        subtitle: 'សម្រាប់សិក្ខាកាមបញ្ចប់ Entry Class ដែលចង់បានការណែនាំផ្ទាល់ដៃ · ត្រឹម ៣០ កៅអីប៉ុណ្ណោះ', // REVIEW
        includes: [
          'ការបំបែកផែនការអាជីវកម្មម៉ាតផ្ទាល់ខ្លួនរបស់អ្នកយ៉ាងលម្អិត ដោយប្រើឯកសារពីក្រុមការងារ', // REVIEW
          'ផែនការសកម្មភាព ៣០ ថ្ងៃ ជាមួយការតាមដានគាំទ្រ', // REVIEW
          'ការប្រឹក្សាផ្ទាល់ ១ ទល់ ១ រយៈពេល ១ ម៉ោងជាមួយ Vinn លើផែនការអាជីវកម្មរបស់អ្នក', // REVIEW
          'ផ្លូវឆ្ពោះទៅការពិភាក្សាហ្វ្រង់ឆាយ VinMart សម្រាប់សិក្ខាកាមដែលមានលក្ខណៈសម្បត្តិគ្រប់គ្រាន់', // REVIEW
        ],
        ctaPrefix: 'កក់កៅអី Mart Breakthrough', // REVIEW
      },
    },
    bonuses: {
      eyebrow: 'ឯកសារបន្ថែមពេលចុះឈ្មោះ', // REVIEW
      heading: 'អ្វីដែលរួមបញ្ចូលពេលអ្នកចុះឈ្មោះ', // REVIEW
      imagePlaceholderLabel: '[រូបភាពគំរូឯកសារបន្ថែម]', // REVIEW
      items: {
        bonus1: {
          label: 'អត្ថប្រយោជន៍ទី ១', // REVIEW
          title: 'សៀវភៅណែនាំ Vinn Formula', // REVIEW
          description:
            'លំដាប់ជំហាន comment-to-content-to-funnel របស់គាត់ ជាទម្រង់បោះពុម្ព/PDF។', // REVIEW
        },
        bonus2: {
          label: 'អត្ថប្រយោជន៍ទី ២', // REVIEW
          title: 'បញ្ជីត្រួតពិនិត្យចាប់ផ្តើមម៉ាត', // REVIEW
          description:
            'អ្វីដែលត្រូវពិនិត្យមុនពេលចុះហត្ថលេខាលើកិច្ចសន្យាជួល ជ្រើសរើសអ្នកផ្គត់ផ្គង់ ឬជ្រើសរើសបុគ្គលិក។', // REVIEW
        },
      },
    },
    about: {
      eyebrow: 'គ្រូបង្រៀន និងអ្នករៀបចំ', // REVIEW
      heading: 'ស្គាល់គ្រូបង្រៀនរបស់អ្នក', // REVIEW
      vinnRole: 'ស្ថាបនិក VinMart Cambodia', // REVIEW
      vinnBio:
        'ស្ថាបនិក VinMart Cambodia និងជាអ្នកជំរុញផលិតផលខ្មែរ។ Vinn បានកសាងអ្នកតាមដានចំនួន 2.06M លើ Facebook និង TikTok ហើយប្រែក្លាយការចាប់អារម្មណ៍នោះទៅជាសាខាហាងជាច្រើនក្នុងរយៈពេលប្រហែល ១ ឆ្នាំ។', // REVIEW
      vinnPhotoPlaceholder: '[រូបភាព Vinn]', // REVIEW
      followFacebook: 'Facebook',
      followTikTok: 'TikTok',
      presentedBy: 'រៀបចំដោយ KLTURE.ACADEMY', // REVIEW
      kltureDescription:
        'ផ្នែកបណ្តុះបណ្តាលរបស់ KLTURE.MEDIA ដែលកសាងម៉ាកយីហោផ្ទាល់ខ្លួន និងអាជីវកម្មនៅពីក្រោយវា។', // REVIEW
      kltureLogoPlaceholder: '[ឡូហ្គោ KLTURE.ACADEMY]', // REVIEW
    },
    register: {
      eyebrow: 'ទម្រង់ចុះឈ្មោះលើទំព័រ', // REVIEW
      heading: 'កក់កៅអីរបស់ខ្ញុំ',
      waitlistHeading: 'ចុះឈ្មោះរង់ចាំ',
      liveSummary: '{className} · ${price} ({tierName}) · {seats} {seatsLeft}',
      waitlistSummary: '{className} · អស់កៅអីហើយ — បើកទទួលការចុះឈ្មោះរង់ចាំ', // REVIEW
      fields: {
        fullName: 'ឈ្មោះពេញ', // REVIEW
        fullNamePlaceholder: 'បញ្ចូលឈ្មោះពេញរបស់អ្នក', // REVIEW
        phone: 'លេខទូរស័ព្ទ', // REVIEW
        phonePlaceholder: '12 345 678',
        telegram: 'ឈ្មោះគណនី Telegram', // REVIEW
        telegramPlaceholder: '@username',
        email: 'អ៊ីមែល', // REVIEW
        emailPlaceholder: 'you@company.com',
        optionalTag: 'ជាជម្រើស', // REVIEW
        classChoice: 'ជ្រើសរើសថ្នាក់រៀន', // REVIEW
        entryOptionTitle: 'Entry Class — ពីសូន្យ ទៅជាម៉ាតដំបូងរបស់អ្នក', // REVIEW
        breakthroughOptionTitle: 'Mart Breakthrough — បំបែកផែនការអាជីវកម្មម៉ាតរបស់អ្នក', // REVIEW
        businessStage: 'ដំណាក់កាលអាជីវកម្ម', // REVIEW
        businessStagePlaceholder: 'ជ្រើសរើសស្ថានភាពបច្ចុប្បន្នរបស់អ្នក', // REVIEW
        businessStages: {
          planning: 'កំពុងរៀបចំផែនការចាប់ផ្តើម', // REVIEW
          ownBusiness: 'ខ្ញុំមានអាជីវកម្មផ្ទាល់ខ្លួន', // REVIEW
          ownRetail: 'ខ្ញុំមានហាងលក់រាយផ្ទាល់ខ្លួន', // REVIEW
          wantFranchise: 'ខ្ញុំចង់បើកហ្វ្រង់ឆាយ', // REVIEW
        },
        goal: 'តើអ្នកចង់រៀនអ្វីជាងគេ?', // REVIEW
        goalPlaceholder: 'ចែករំលែកគោលដៅអាជីវកម្ម ឬបញ្ហាប្រឈមបច្ចុប្បន្ន (ជាជម្រើស)', // REVIEW
        preferredLanguage: 'ភាសាដែលពេញចិត្ត', // REVIEW
        languages: {
          km: 'ខ្មែរ',
          en: 'English',
          zh: '中文',
        },
        consentPrefix: 'ខ្ញុំយល់ព្រមឱ្យក្រុមការងារទាក់ទងអំពី Masterclass នេះ និងទទួលយក ', // REVIEW
        termsLink: 'លក្ខខណ្ឌប្រើប្រាស់', // REVIEW
        andWord: ' និង ', // REVIEW
        privacyLink: 'គោលការណ៍ឯកជនភាព', // REVIEW
      },
      submitPrefix: 'កក់កៅអីរបស់ខ្ញុំ',
      submitWaitlist: 'ចុះឈ្មោះរង់ចាំ',
      noPaymentNote:
        'មិនទាន់តម្រូវឱ្យបង់ប្រាក់ថ្ងៃនេះទេ។ ក្រុមការងាររបស់យើងនឹងទាក់ទងអ្នកតាម Telegram ក្នុងរយៈពេល ២៤ ម៉ោង ដើម្បីបញ្ជាក់កៅអី និងការទូទាត់។ តម្លៃរបស់អ្នកត្រូវបានរក្សាទុកនៅពេលចុះឈ្មោះ។', // REVIEW
      waitlistNote:
        'មិនទាន់តម្រូវឱ្យបង់ប្រាក់ថ្ងៃនេះទេ។ ការចុះឈ្មោះរង់ចាំផ្តល់អាទិភាពជូនដំណឹងដល់អ្នកមុនគេតាម Telegram។', // REVIEW
      errors: {
        fullNameRequired: 'សូមបញ្ចូលឈ្មោះពេញរបស់អ្នក។', // REVIEW
        phoneRequired: 'សូមបញ្ចូលលេខទូរស័ព្ទរបស់អ្នក។', // REVIEW
        phoneInvalid: 'សូមបញ្ចូលលេខទូរស័ព្ទឱ្យបានត្រឹមត្រូវ (យ៉ាងតិច ៧ ខ្ទង់)។', // REVIEW
        telegramRequired: 'សូមបញ្ចូលឈ្មោះគណនី Telegram របស់អ្នក។', // REVIEW
        telegramInvalid: 'ឈ្មោះគណនី Telegram ត្រូវតែចាប់ផ្តើមដោយ @ (ឧ. @yourname)។', // REVIEW
        emailInvalid: 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។', // REVIEW
        businessStageRequired: 'សូមជ្រើសរើសដំណាក់កាលអាជីវកម្មរបស់អ្នក។', // REVIEW
        consentRequired: 'សូមយល់ព្រមនឹងលក្ខខណ្ឌ និងគោលការណ៍ឯកជនភាព ដើម្បីបន្ត។', // REVIEW
      },
      success: {
        titlePrefix: 'អ្នកស្ថិតក្នុងបញ្ជីហើយ,', // REVIEW
        waitlistTitlePrefix: 'អ្នកស្ថិតក្នុងបញ្ជីរង់ចាំហើយ,', // REVIEW
        subtitle: 'សំណើកក់កៅអីរបស់អ្នកត្រូវបានកត់ត្រា ហើយតម្លៃបច្ចុប្បន្នត្រូវបានរក្សាទុក។', // REVIEW
        waitlistSubtitle: 'សំណើចុះឈ្មោះរង់ចាំរបស់អ្នកត្រូវបានកត់ត្រា។ ក្រុមការងារនឹងជូនដំណឹងអ្នកមុនគេតាម Telegram។', // REVIEW
        stepsTitle: 'ជំហានបន្ទាប់', // REVIEW
        steps: [
          '១. យើងផ្ញើសារទៅអ្នកតាម Telegram ក្នុងរយៈពេល ២៤ ម៉ោង', // REVIEW
          '២. បញ្ជាក់ការទូទាត់ប្រាក់', // REVIEW
          '៣. ទទួលបានការបញ្ជាក់កៅអីរបស់អ្នក', // REVIEW
        ],
        joinTelegram: 'ចូលរួម Telegram Channel របស់យើង', // REVIEW
        selectedSummaryLabel: 'ជម្រើសដែលបានកក់', // REVIEW
      },
    },
    faq: {
      eyebrow: 'សំណួរទូទៅ', // REVIEW
      heading: 'សំណួរដែលសួរញឹកញាប់', // REVIEW
      items: [
        {
          q: 'តើវគ្គនេះរៀនតាមអនឡាញ ឬផ្ទាល់?', // REVIEW
          a: 'រៀនផ្ទាល់នៅរាជធានីភ្នំពេញ នៅ [[VENUE]]។', // REVIEW
        },
        {
          q: 'តើបង្រៀនជាភាសាអ្វី?', // REVIEW
          a: 'ភាសាខ្មែរ។ [[Translation/notes support if offered]]។', // REVIEW
        },
        {
          q: 'តើខ្ញុំត្រូវបង់ប្រាក់ដោយរបៀបណា?', // REVIEW
          a: 'ក្រុមការងាររបស់យើងបញ្ជាក់កៅអីរបស់អ្នកតាម Telegram និងផ្តល់ជម្រើសទូទាត់ ([[PAYMENT_METHODS e.g. ABA / bank transfer]])។', // REVIEW
        },
        {
          q: 'ចុះប្រសិនបើតម្លៃឡើងថ្លៃបន្ទាប់ពីខ្ញុំចុះឈ្មោះ?', // REVIEW
          a: 'តម្លៃរបស់អ្នកត្រូវបានរក្សាទុកតាមជុំដែលកំពុងបើកនៅពេលអ្នកចុះឈ្មោះ ប្រសិនបើអ្នកបញ្ចប់ការទូទាត់ក្នុងរយៈពេល [[48 hours]]។', // REVIEW
        },
        {
          q: 'តើខ្ញុំអាចសុំប្រាក់ត្រឡប់វិញបានទេ?', // REVIEW
          a: '[[REFUND_POLICY]]',
        },
        {
          q: 'តើខ្ញុំត្រូវមានអាជីវកម្មស្រាប់ឬទេ?', // REVIEW
          a: 'មិនចាំបាច់ទេ។ Entry Class ត្រូវបានរៀបចំឡើងសម្រាប់អ្នកដែលកំពុងរៀបចំផែនការបើកហាងដំបូង ក៏ដូចជាម្ចាស់អាជីវកម្មបច្ចុប្បន្ន។', // REVIEW
        },
        {
          q: 'តើ Mart Breakthrough គឺជាអ្វី?', // REVIEW
          a: 'ជាថ្នាក់បន្តសម្រាប់សិក្ខាកាមដែលបានបញ្ចប់ថ្នាក់ដំបូង ដែលចង់ឱ្យបំបែកផែនការអាជីវកម្មផ្ទាល់ខ្លួន បូករួមនឹងផែនការសកម្មភាព ៣០ ថ្ងៃ និងការប្រឹក្សា ១ ទល់ ១ ជាមួយ Vinn។', // REVIEW
        },
        {
          q: 'តើមានការធានាចំណូលឬទេ?', // REVIEW
          a: 'ទេ។ លទ្ធផលអាស្រ័យលើការខិតខំប្រឹងប្រែង ដើមទុន ទីតាំង និងទីផ្សាររបស់អ្នក។ Vinn ចែករំលែកនូវអ្វីដែលបានដំណើរការសម្រាប់គាត់។', // REVIEW
        },
      ],
    },
    finalCta: {
      headlineBefore: 'អ្នកតាមដានរបស់អ្នក អាចក្លាយជា', // REVIEW
      headlineAccent: 'ហាងដំបូងរបស់អ្នក', // REVIEW
      headlineAfter: '។', // REVIEW
    },
    footer: {
      organizedBy: 'រៀបចំដោយ KLTURE.ACADEMY ដោយសហការជាមួយ VinMart Cambodia', // REVIEW
      contactLabel: 'ទំនាក់ទំនង', // REVIEW
      terms: 'លក្ខខណ្ឌប្រើប្រាស់', // REVIEW
      privacy: 'គោលការណ៍ឯកជនភាព', // REVIEW
      disclaimer: 'សេចក្តីជូនដំណឹងបដិសេធការទទួលខុសត្រូវ', // REVIEW
      smallPrint: 'លទ្ធផលដែលបង្ហាញគឺជាលទ្ធផលផ្ទាល់ខ្លួនរបស់ Vinn និងមិនមែនជាការធានាដល់លទ្ធផលរបស់អ្នកទេ។', // REVIEW
      copyright: '© 2027 KLTURE.ACADEMY. រក្សាសិទ្ធិគ្រប់យ៉ាង។', // REVIEW
    },
    stickyMobile: {
      reserveShort: 'កក់កៅអី', // REVIEW
      waitlistShort: 'រង់ចាំ', // REVIEW
    },
    legal: {
      governingLawLabel: 'ច្បាប់គ្រប់គ្រង', // REVIEW
      governingLawValue: 'ព្រះរាជាណាចក្រកម្ពុជា', // REVIEW
      operatorLabel: 'ប្រតិបត្តិករ', // REVIEW
      operatorValue: 'KLTURE.ACADEMY (ផ្នែកបណ្តុះបណ្តាលរបស់ KLTURE.MEDIA)', // REVIEW
      terms: {
        title: 'លក្ខខណ្ឌប្រើប្រាស់ (Terms & Conditions)', // REVIEW
        updated: 'ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ២០២៧', // REVIEW
        sections: [
          {
            heading: '១. អ្នករៀបចំ និងការចុះឈ្មោះ', // REVIEW
            body: 'វគ្គ Masterclass នេះ ("VINN x KLTURE.ACADEMY — From Followers to Franchise") ត្រូវបានដំណើរការដោយ KLTURE.ACADEMY ដោយសហការជាមួយ VinMart Cambodia។ ការដាក់ស្នើទម្រង់ចុះឈ្មោះរក្សាទុកកៅអីរបស់អ្នកក្រោមតម្លៃបច្ចុប្បន្ន ដោយរង់ចាំការបញ្ជាក់ការទូទាត់ក្នុងរយៈពេល [[48 hours]]។', // REVIEW
          },
          {
            heading: '២. ការទូទាត់ និងការបញ្ជាក់កៅអី', // REVIEW
            body: 'មិនមានការប្រមូលប្រាក់តាមអនឡាញក្នុងពេលចុះឈ្មោះដំបូងទេ។ ក្រុមការងាររបស់យើងទាក់ទងតាម Telegram ដើម្បីផ្ទៀងផ្ទាត់កៅអី និងចែករំលែកវិធីទូទាត់ផ្លូវការ ([[PAYMENT_METHODS e.g. ABA / bank transfer]])។', // REVIEW
          },
          {
            heading: '៣. ការលុបចោល និងការបង្វិលប្រាក់', // REVIEW
            body: 'ការបង្វិលប្រាក់ ការផ្ទេរសិទ្ធិកៅអី និងការផ្លាស់ប្តូរកាលវិភាគអនុវត្តតាមគោលការណ៍៖ [[REFUND_POLICY]]។', // REVIEW
          },
          {
            heading: '៤. ច្បាប់គ្រប់គ្រង', // REVIEW
            body: 'លក្ខខណ្ឌទាំងនេះស្ថិតនៅក្រោមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។', // REVIEW
          },
        ],
      },
      privacy: {
        title: 'គោលការណ៍ឯកជនភាព (Privacy Policy)', // REVIEW
        updated: 'ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ២០២៧', // REVIEW
        sections: [
          {
            heading: '១. អ្នកគ្រប់គ្រងទិន្នន័យ', // REVIEW
            body: 'KLTURE.ACADEMY ប្រមូល និងដំណើរការព័ត៌មានចុះឈ្មោះ (ឈ្មោះពេញ លេខទូរស័ព្ទ Telegram អ៊ីមែលជាជម្រើស ដំណាក់កាលអាជីវកម្ម និងទិន្នន័យ UTM) សម្រាប់តែការគ្រប់គ្រងការកក់កៅអី Masterclass និងការទំនាក់ទំនងព្រឹត្តិការណ៍ប៉ុណ្ណោះ។', // REVIEW
          },
          {
            heading: '២. របៀបប្រើប្រាស់ព័ត៌មាន', // REVIEW
            body: 'ព័ត៌មានទំនាក់ទំនងរបស់អ្នកត្រូវបានប្រើដោយក្រុមការងារ KLTURE.ACADEMY ដើម្បីទាក់ទងអ្នកតាម Telegram ឬទូរស័ព្ទអំពីការបញ្ជាក់កៅអី ការទូទាត់ និងព័ត៌មានទីតាំងនៅភ្នំពេញ។', // REVIEW
          },
          {
            heading: '៣. ច្បាប់គ្រប់គ្រង និងទំនាក់ទំនង', // REVIEW
            body: 'គោលការណ៍នេះស្ថិតនៅក្រោមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។ សម្រាប់សំណើឯកជនភាព សូមទាក់ទង KLTURE.ACADEMY តាម zell@klture.media, (+855) 17686682 + Telegram ឬ (+855) 10686682 + Whatsapp។', // REVIEW
          },
        ],
      },
      disclaimer: {
        title: 'សេចក្តីបដិសេធការធានាលទ្ធផល (Disclaimer)', // REVIEW
        updated: 'ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ២០២៧', // REVIEW
        sections: [
          {
            heading: '១. មិនមានការធានាលទ្ធផល', // REVIEW
            body: 'តួលេខទាំងអស់ដែលបង្ហាញលើគេហទំព័រនេះ (អ្នកតាមដាន 2.06M ការមើល 1.8M ការចែករំលែក 8,361 និងការបើកសាខាហាង) គឺជាលទ្ធផលប្រវត្តិសាស្ត្រពិតរបស់ Vinn និង VinMart Cambodia ហើយមិនមែនជាការធានាដល់ប្រាក់ចំណូល ឬលទ្ធផលរបស់អ្នកទេ។', // REVIEW
          },
          {
            heading: '២. ការទទួលខុសត្រូវផ្ទាល់ខ្លួន', // REVIEW
            body: 'លទ្ធផលអាជីវកម្មអាស្រ័យលើដើមទុន ទីតាំង ការអនុវត្ត និងស្ថានភាពទីផ្សារ។ ឯកសារនេះដំណើរការដោយ KLTURE.ACADEMY និងស្ថិតនៅក្រោមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។', // REVIEW
          },
        ],
      },
    },
  },
  zh: {
    meta: {
      title: 'VINN x KLTURE.ACADEMY — 从粉丝到加盟连锁 Masterclass', // REVIEW
      description:
        '由 VinMart Cambodia 创始人 Vinn 亲自全程讲授的多日线下实战 Masterclass，系统拆解如何将 206 万粉丝转化为实体门店与加盟体系。', // REVIEW
    },
    common: {
      brand: 'VINN x KLTURE.ACADEMY',
      masterclass: 'Masterclass',
      earlyBird: 'Early Bird',
      risingTier: 'Rising Tier',
      finalCall: 'Final Call',
      vinnFormula: 'Vinn Formula',
      martBreakthrough: 'Mart Breakthrough',
      ctaMain: '立即预留席位',
      ctaSecondary: '立即报名',
      seatsLeft: '剩余席位',
      waitlist: '加入候补名单',
      priceRises: '距离涨价还有',
      soldOut: '已售罄',
      close: '关闭', // REVIEW
      backToHome: '返回课程主页', // REVIEW
    },
    nav: {
      program: '课程内容', // REVIEW
      schedule: '日程安排', // REVIEW
      pricing: '席位价格', // REVIEW
      faq: '常见问题', // REVIEW
      menuOpen: '打开导航菜单', // REVIEW
      menuClose: '关闭导航菜单', // REVIEW
    },
    hero: {
      kicker: 'KLTURE.ACADEMY Masterclass', // REVIEW
      headlinePrefix: '从粉丝到', // REVIEW
      headlineAccent: '加盟连锁', // REVIEW
      subheadline:
        '由 VinMart Cambodia 创始人 Vinn 全程亲授的多日线下 Masterclass。学习她如何用约一年时间将 206 万粉丝转化为多家实体门店——以及你如何在投入数万美元从零试错之前，掌握开店与运营方法。', // REVIEW
      facts: {
        datesLabel: '[[EVENT_DATES]]',
        venueLabel: '[[VENUE, Phnom Penh]]',
        language: '高棉语授课', // REVIEW
        capacity: '限额 100 席', // REVIEW
      },
      liveSeatsLabel: 'LIVE SEATS',
      tierRemainingNote: '当前阶段剩余 Early Bird 席位', // REVIEW
      earlyBirdEndsIn: 'Early Bird 优惠截止倒计时', // REVIEW
      priceEndsInPrefix: '价格截止倒计时', // REVIEW
      watchStory: '观看 Vinn 的故事', // REVIEW
      portraitPlaceholderTitle: '[Vinn 照片]', // REVIEW
      portraitPlaceholderCaption: 'VinMart Cambodia 创始人', // REVIEW
      storyModalTitle: '观看 Vinn 的故事', // REVIEW
      storyModalSubtitle: '她如何用约一年时间把 206 万粉丝转化为实体零售门店。', // REVIEW
      storyVideoPlaceholder: '[视频嵌入占位符：Vinn 故事介绍]', // REVIEW
    },
    countdown: {
      days: '天', // REVIEW
      hours: '时', // REVIEW
      minutes: '分', // REVIEW
      seconds: '秒', // REVIEW
      ended: '本阶段已结束', // REVIEW
      classStartsIn: '距离开课还有', // REVIEW
      classStarted: 'Masterclass 课程已开始', // REVIEW
      phnomPenhTime: '2027年1月16日 · 09:00 ICT', // REVIEW
    },
    proof: {
      eyebrow: '真实增长数据', // REVIEW
      heading: 'Vinn 背后的真实数据', // REVIEW
      stats: {
        audienceValue: '2.06M',
        audienceLabel: '全平台粉丝总量（Facebook 110 万 + TikTok 96 万）', // REVIEW
        viewsValue: '1.8M',
        viewsLabel: '单条评论回复视频播放量', // REVIEW
        sharesValue: '8,361',
        sharesLabel: '该视频转发次数，并直接带来加盟咨询需求', // REVIEW
        branchesValue: 'Multiple branches',
        branchesLabel: '约 1 年内开出多家实体门店', // REVIEW
      },
      videoEmbedLabel: '[视频嵌入位：180 万播放量的回复视频]', // REVIEW
      videoEmbedNote: '正是这条回应观众真实提问的视频，将线上流量转化为线下加盟意向', // REVIEW
      verifiedCaption: '数据经 VinMart 核实，[[VERIFICATION_DATE]]。', // REVIEW
      studentResultsHeading: '学员成果', // REVIEW
    },
    features: {
      eyebrow: '核心课程模块', // REVIEW
      heading: '你将从 Vinn 学到什么', // REVIEW
      intro:
        '这里没有空洞理论。Vinn 将手把手传授她亲自走通的实战顺序：在公开平台回应真实问题，让评论回复延续品牌故事，把关注度转化为进店顾客，再把顾客转化为实体门店。', // REVIEW
      items: {
        vinnFormula: {
          title: 'Vinn Formula',
          description: '她总结的“评论—内容—转化漏斗”核心方法论，逐步拆解可复制细节。', // REVIEW
        },
        learnToOwn: {
          title: '学会做老板（Learn to Own）', // REVIEW
          description: '在你投入大笔资金之前，先搞清楚拥有一家超市门店真正需要具备什么。', // REVIEW
        },
        learnToOperate: {
          title: '学会日常运营（Learn to Operate）', // REVIEW
          description: '门店日常管理实务：选品结构、供应商对接、团队管理与毛利控制。', // REVIEW
        },
        followersToFranchise: {
          title: '从粉丝到加盟连锁', // REVIEW
          description: '如何把个人与品牌粉丝势能转化为加盟商需求，以及下一步如何扩张。', // REVIEW
        },
      },
    },
    schedule: {
      eyebrow: '多日课程结构', // REVIEW
      heading: 'Masterclass 课程日程', // REVIEW
      dayPrefix: '第', // REVIEW
      ctaBook: '立即预留席位',
      days: {
        day1: {
          theme: 'FOLLOWERS', // REVIEW
          title: 'Vinn Formula 流量与转化体系', // REVIEW
          bullets: [
            '一条评论回复视频如何自然获得 180 万播放与 8,361 次转发。', // REVIEW
            '搭建“评论—内容—漏斗”系统，吸引真正愿意买单的客户。', // REVIEW
            '把线上注意力转化为到店信任度与持续客流。', // REVIEW
          ],
        },
        day2: {
          theme: 'FIRST MART', // REVIEW
          title: '从零打造你的第一家超市门店', // REVIEW
          bullets: [
            '学会拥有：资金配置、铺面租约核查，避开昂贵的新手试错坑。', // REVIEW
            '学会运营：高棉本地产品与零售商品采购、供应链谈判与员工管理。', // REVIEW
            '门店单店模型、库存周转与零售毛利保护机制。', // REVIEW
          ],
        },
        day3: {
          theme: 'FRANCHISE', // REVIEW
          title: '从一家店复制到多家连锁', // REVIEW
          bullets: [
            '门店标准化运营流程设计，为多店扩张打好基础。', // REVIEW
            '如何通过公开内容叙事持续吸引优质加盟合作方。', // REVIEW
            '制定结业后可执行落地的未来 30 天行动计划。', // REVIEW
          ],
        },
      },
    },
    audience: {
      eyebrow: '报名前请先确认', // REVIEW
      heading: '本课程适合谁？', // REVIEW
      forYouTitle: '如果你符合以下情况，本课程适合你…', // REVIEW
      forYouItems: [
        '你已经拥有企业或创业项目，希望突破纯线上局限', // REVIEW
        '你计划开设超市或零售门店，希望避免昂贵的试错成本', // REVIEW
        '你已经有粉丝关注，但流量还不足以支撑实体房租与运营', // REVIEW
        '你正在考虑连锁加盟，希望从内部看懂真实商业模型', // REVIEW
      ],
      notForYouTitle: '如果你属于以下情况，请勿报名…', // REVIEW
      notForYouItems: [
        '你只想寻找一夜暴富的捷径', // REVIEW
        '你尚未准备好为实体商业投入真实的时间与资金', // REVIEW
        '你只打算看免费内容', // REVIEW
      ],
    },
    pricing: {
      eyebrow: '阶梯票价与名额', // REVIEW
      heading: '选择你的课程班别', // REVIEW
      subtitle: '所有班别均严格限制席位并采用阶梯定价。提交报名即可锁定当前阶段价格。', // REVIEW
      statusLabels: {
        active: '当前开放', // REVIEW
        next: '下一阶段', // REVIEW
        locked: '未开放', // REVIEW
        sold_out: '已售罄',
        expired: '已截止', // REVIEW
      },
      seatsUnit: '席', // REVIEW
      soldOutBanner: '已售罄 — 加入候补名单获取下期通知', // REVIEW
      priceRiseRule:
        '当 {tierName} 席位售罄或倒计时结束时（以先到者为准），价格将上调至 ${nextPrice}。', // REVIEW
      priceAtMaxTier: '最终阶段价格已开启，售完即止。', // REVIEW
      includesLabel: '课程包含', // REVIEW
      entryClass: {
        tag: 'ENTRY CLASS', // REVIEW
        title: '从零到你的第一家门店', // REVIEW
        subtitle: 'Vinn 亲授线下 Masterclass · 每期限额 100 席', // REVIEW
        includes: [
          '全程 Masterclass 线下课程席位', // REVIEW
          'Vinn Formula 实战手册 / 讲义', // REVIEW
          '结业证书', // REVIEW
          '[[EXTRA_INCLUDES]]',
        ],
        ctaPrefix: '预留基础班席位', // REVIEW
      },
      breakthroughClass: {
        badge: 'FRANCHISE-QUALIFIED TRACK', // REVIEW
        tag: '进阶班', // REVIEW
        title: 'Mart Breakthrough：深度拆解你的门店商业计划', // REVIEW
        subtitle: '面向需要手把手落地的 Entry Class 结业学员 · 每期仅限 30 席', // REVIEW
        includes: [
          '使用团队提供的专用讲义，深度拆解你自己的门店商业计划书', // REVIEW
          '30 天落地行动计划及后续跟进支持', // REVIEW
          '与 Vinn 进行 1 小时 1 对 1 商业计划专项咨询', // REVIEW
          '符合条件的学员可获得进入 VinMart 加盟洽谈的通道', // REVIEW
        ],
        ctaPrefix: '预留进阶班席位', // REVIEW
      },
    },
    bonuses: {
      eyebrow: '报名即享资料', // REVIEW
      heading: '报名附带实战资料', // REVIEW
      imagePlaceholderLabel: '[资料预览占位图]', // REVIEW
      items: {
        bonus1: {
          label: '附赠资料 01', // REVIEW
          title: 'Vinn Formula 实战手册', // REVIEW
          description: '完整收录她的“评论—内容—转化漏斗”分步指南（印刷版/PDF）。', // REVIEW
        },
        bonus2: {
          label: '附赠资料 02', // REVIEW
          title: '超市开店核查清单', // REVIEW
          description: '签租约、选供应商与招聘员工前必须逐项核对的关键检查清单。', // REVIEW
        },
      },
    },
    about: {
      eyebrow: '导师与主办方', // REVIEW
      heading: '认识你的导师', // REVIEW
      vinnRole: 'VinMart Cambodia 创始人', // REVIEW
      vinnBio:
        'VinMart Cambodia 创始人及柬埔寨本土产品推广者。Vinn 在 Facebook 和 TikTok 积累了 206 万粉丝，并在约一年内把线上关注度转化为多家线下实体门店。', // REVIEW
      vinnPhotoPlaceholder: '[Vinn 个人照片]', // REVIEW
      followFacebook: 'Facebook',
      followTikTok: 'TikTok',
      presentedBy: '由 KLTURE.ACADEMY 荣誉呈献', // REVIEW
      kltureDescription:
        'KLTURE.MEDIA 旗下培训机构，专注打造个人品牌及其背后的实体商业体系。', // REVIEW
      kltureLogoPlaceholder: '[KLTURE.ACADEMY 标志]', // REVIEW
    },
    register: {
      eyebrow: '站内席位预留', // REVIEW
      heading: '立即预留席位',
      waitlistHeading: '加入候补名单',
      liveSummary: '{className} · ${price} ({tierName}) · {seats} {seatsLeft}',
      waitlistSummary: '{className} · 已售罄 — 下期候补通道已开启', // REVIEW
      fields: {
        fullName: '姓名', // REVIEW
        fullNamePlaceholder: '请输入您的全名', // REVIEW
        phone: '联系电话', // REVIEW
        phonePlaceholder: '12 345 678',
        telegram: 'Telegram 用户名', // REVIEW
        telegramPlaceholder: '@username',
        email: '电子邮箱', // REVIEW
        emailPlaceholder: 'you@company.com',
        optionalTag: '选填', // REVIEW
        classChoice: '选择报名班别', // REVIEW
        entryOptionTitle: 'Entry Class — 从零到你的第一家门店', // REVIEW
        breakthroughOptionTitle: 'Mart Breakthrough — 深度拆解你的门店商业计划', // REVIEW
        businessStage: '目前商业阶段', // REVIEW
        businessStagePlaceholder: '请选择您当前的阶段', // REVIEW
        businessStages: {
          planning: '计划创业起步', // REVIEW
          ownBusiness: '我已拥有一家企业', // REVIEW
          ownRetail: '我已拥有一家零售门店', // REVIEW
          wantFranchise: '我希望了解加盟合作', // REVIEW
        },
        goal: '你最想学习哪方面内容？', // REVIEW
        goalPlaceholder: '简述您的商业目标或当前痛点（选填）', // REVIEW
        preferredLanguage: '偏好沟通语言', // REVIEW
        languages: {
          km: 'ខ្មែរ (高棉语)', // REVIEW
          en: 'English (英语)', // REVIEW
          zh: '中文', // REVIEW
        },
        consentPrefix: '我同意主办方就本次 Masterclass 与我联系，并接受 ', // REVIEW
        termsLink: '条款与条件', // REVIEW
        andWord: ' 及 ', // REVIEW
        privacyLink: '隐私政策', // REVIEW
      },
      submitPrefix: '立即预留席位',
      submitWaitlist: '加入候补名单',
      noPaymentNote:
        '今日无需付款。我们的团队将在 24 小时内通过 Telegram 联系您确认席位与付款方式。提交报名即可锁定当前阶段价格。', // REVIEW
      waitlistNote:
        '今日无需付款。加入候补名单后，下期名额开放时我们将第一时间通过 Telegram 通知您。', // REVIEW
      errors: {
        fullNameRequired: '请输入您的全名。', // REVIEW
        phoneRequired: '请输入您的联系电话。', // REVIEW
        phoneInvalid: '请输入有效的电话号码（至少 7 位数字）。', // REVIEW
        telegramRequired: '请输入您的 Telegram 用户名。', // REVIEW
        telegramInvalid: 'Telegram 用户名必须以 @ 开头（例如 @yourname）。', // REVIEW
        emailInvalid: '请输入有效的电子邮箱地址。', // REVIEW
        businessStageRequired: '请选择您当前的商业阶段。', // REVIEW
        consentRequired: '请勾选同意条款与隐私政策后继续。', // REVIEW
      },
      success: {
        titlePrefix: '您已成功登记，', // REVIEW
        waitlistTitlePrefix: '您已加入候补名单，', // REVIEW
        subtitle: '您的席位预留申请已记录，当前阶段价格已为您锁定。', // REVIEW
        waitlistSubtitle: '您的候补申请已记录。新席位开放时我们将第一时间通过 Telegram 通知您。', // REVIEW
        stepsTitle: '接下来会发生什么', // REVIEW
        steps: [
          '1. 我们将在 24 小时内通过 Telegram 联系您', // REVIEW
          '2. 核对并完成付款确认', // REVIEW
          '3. 收到正式席位确认函', // REVIEW
        ],
        joinTelegram: '加入我们的 Telegram 频道', // REVIEW
        selectedSummaryLabel: '已选课程信息', // REVIEW
      },
    },
    faq: {
      eyebrow: '常见疑问解答', // REVIEW
      heading: '常见问题', // REVIEW
      items: [
        {
          q: '这是线上课还是线下课？', // REVIEW
          a: '线下实地面授，地点位于金边 [[VENUE]]。', // REVIEW
        },
        {
          q: '课程使用什么语言授课？', // REVIEW
          a: '全程高棉语授课。[[Translation/notes support if offered]]。', // REVIEW
        },
        {
          q: '如何完成付款？', // REVIEW
          a: '我们的团队将在 Telegram 上与您确认席位，并提供付款方式（[[PAYMENT_METHODS e.g. ABA / bank transfer]]）。', // REVIEW
        },
        {
          q: '如果报名后课程涨价怎么办？', // REVIEW
          a: '只要您在报名后 [[48 hours]] 内完成付款，您的价格将锁定在提交报名时的有效阶梯价。', // REVIEW
        },
        {
          q: '可以申请退款吗？', // REVIEW
          a: '[[REFUND_POLICY]]',
        },
        {
          q: '需要提前有自己的生意才能参加吗？', // REVIEW
          a: '不需要。Entry Class 专为准备开设第一家门店的创业者以及现有企业主设计。', // REVIEW
        },
        {
          q: '什么是 Mart Breakthrough？', // REVIEW
          a: '这是面向已结业学员的进阶实战班，提供商业计划书深度拆解、30 天行动计划以及与 Vinn 的 1 对 1 咨询。', // REVIEW
        },
        {
          q: '课程是否保证收入或回报？', // REVIEW
          a: '不保证。商业结果取决于您的执行力、资金、选址与市场环境。Vinn 分享的是她自己走通的方法。', // REVIEW
        },
      ],
    },
    finalCta: {
      headlineBefore: '你的粉丝，可以成为你的', // REVIEW
      headlineAccent: '第一家门店', // REVIEW
      headlineAfter: '。', // REVIEW
    },
    footer: {
      organizedBy: '由 KLTURE.ACADEMY 联合 VinMart Cambodia 主办', // REVIEW
      contactLabel: '联系方式', // REVIEW
      terms: '条款与条件', // REVIEW
      privacy: '隐私政策', // REVIEW
      disclaimer: '免责声明', // REVIEW
      smallPrint: '页面展示的数据均为 Vinn 个人及企业历史成果，不构成对您未来结果的保证。', // REVIEW
      copyright: '© 2027 KLTURE.ACADEMY. 保留所有权利。', // REVIEW
    },
    stickyMobile: {
      reserveShort: '预留席位', // REVIEW
      waitlistShort: '候补', // REVIEW
    },
    legal: {
      governingLawLabel: '适用法律', // REVIEW
      governingLawValue: '柬埔寨王国（Kingdom of Cambodia）', // REVIEW
      operatorLabel: '运营主体', // REVIEW
      operatorValue: 'KLTURE.ACADEMY（KLTURE.MEDIA 旗下培训机构）', // REVIEW
      terms: {
        title: '条款与条件（Terms & Conditions）', // REVIEW
        updated: '最后更新：2027年', // REVIEW
        sections: [
          {
            heading: '1. 主办方与席位预留', // REVIEW
            body: '本 Masterclass（“VINN x KLTURE.ACADEMY — From Followers to Franchise”）由 KLTURE.ACADEMY 联合 VinMart Cambodia 运营。提交报名表即表示按当前有效阶梯价格预留席位，需在 [[48 hours]] 内完成付款确认。', // REVIEW
          },
          {
            heading: '2. 付款与最终确认', // REVIEW
            body: '首次提交报名时不收取线上款项。团队将通过 Telegram 联系核实名额并提供官方付款方式（[[PAYMENT_METHODS e.g. ABA / bank transfer]]）。', // REVIEW
          },
          {
            heading: '3. 取消与退款政策', // REVIEW
            body: '退款、席位转让或改期遵循以下政策：[[REFUND_POLICY]]。', // REVIEW
          },
          {
            heading: '4. 适用法律', // REVIEW
            body: '本条款受柬埔寨王国法律管辖并按其解释。', // REVIEW
          },
        ],
      },
      privacy: {
        title: '隐私政策（Privacy Policy）', // REVIEW
        updated: '最后更新：2027年', // REVIEW
        sections: [
          {
            heading: '1. 信息收集', // REVIEW
            body: 'KLTURE.ACADEMY 收集您的报名信息（姓名、电话、Telegram 用户名、选填邮箱、商业阶段及 UTM 来源参数），仅用于管理 Masterclass 席位预留及课程沟通。', // REVIEW
          },
          {
            heading: '2. 信息使用', // REVIEW
            body: '我们的团队将通过 Telegram 或电话与您联系确认席位、付款指引及金边线下授课地点通知。', // REVIEW
          },
          {
            heading: '3. 适用法律与联系', // REVIEW
            body: '本政策受柬埔寨王国法律管辖。如有隐私相关问询，请联系 KLTURE.ACADEMY：zell@klture.media、(+855) 17686682 + Telegram 或 (+855) 10686682 + Whatsapp。', // REVIEW
          },
        ],
      },
      disclaimer: {
        title: '免责声明（Disclaimer）', // REVIEW
        updated: '最后更新：2027年', // REVIEW
        sections: [
          {
            heading: '1. 无收益保证', // REVIEW
            body: '本网站展示的所有数据（206 万粉丝、180 万视频播放量、8,361 次转发及实体门店扩张情况）均为 Vinn 与 VinMart Cambodia 的真实历史记录，不代表对学员未来收入、利润或经营结果的任何承诺或保证。', // REVIEW
          },
          {
            heading: '2. 商业风险与适用法律', // REVIEW
            body: '零售及加盟经营成果取决于个人执行力、资金规模、选址与市场环境。本声明由 KLTURE.ACADEMY 发布并受柬埔寨王国法律管辖。', // REVIEW
          },
        ],
      },
    },
  },
};
