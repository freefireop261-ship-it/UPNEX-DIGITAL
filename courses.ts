export type ArtKey =
  | "network"
  | "speech"
  | "funnel"
  | "timeline"
  | "phone"
  | "growth"
  | "circuit"
  | "layers"
  | "target"
  | "grid"
  | "ledger"
  | "document"
  | "type";

export interface Course {
  slug: string;
  name: string;
  category: string;
  /** Price in US dollars. 0 = free. */
  price: number;
  description: string;
  overview: string;
  focus: string[];
  audience: string;
  art: ArtKey;
  /** Two accent colours that give each course its own visual identity. */
  accent: [string, string];
}

export const COURSES: Course[] = [
  {
    slug: "affiliate-marketing",
    name: "Affiliate Marketing",
    category: "Marketing",
    price: 0,
    description:
      "Learn how affiliate marketing works and how people earn commissions by recommending products they believe in — a free, friendly place to begin.",
    overview:
      "This free course introduces the foundations of affiliate marketing: how programmes are structured, how recommendations turn into commissions, and how to build trust with an audience. It is designed as an easy first step into the world of digital income.",
    focus: [
      "How affiliate programmes and commissions work",
      "Choosing products and niches thoughtfully",
      "Creating honest, helpful content that earns trust",
      "Sharing links responsibly and ethically",
      "Planning your first steps as an affiliate",
    ],
    audience: "Complete beginners who want to understand a popular digital model with no cost to start.",
    art: "network",
    accent: ["#3EF0C8", "#2F7BFF"],
  },
  {
    slug: "english-speaking",
    name: "English Speaking",
    category: "Communication",
    price: 10,
    description:
      "Build clear, confident spoken English for everyday conversations, study and professional life through guided, practical speaking practice.",
    overview:
      "A practical course focused on speaking with clarity and confidence. It concentrates on useful vocabulary, natural sentence patterns and the habits that help you express ideas calmly in real conversations.",
    focus: [
      "Everyday conversation patterns",
      "Pronunciation and clear delivery",
      "Useful vocabulary for study and work",
      "Building speaking confidence step by step",
      "Introducing yourself and sharing ideas",
    ],
    audience: "Learners who understand some English and want to speak it more fluently and confidently.",
    art: "speech",
    accent: ["#6FE3FF", "#5B8CFF"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Marketing",
    price: 12,
    description:
      "Explore the full landscape of online marketing — audiences, content, channels and campaigns — and learn how businesses reach people online.",
    overview:
      "An introduction to the core ideas behind marketing in the digital world. You will explore how brands find their audience, communicate their message and measure what works across popular online channels.",
    focus: [
      "Understanding audiences and positioning",
      "Content and social media fundamentals",
      "Search, email and paid channels at a high level",
      "Planning a simple marketing campaign",
      "Reading results and improving over time",
    ],
    audience: "Beginners and small-business owners who want a clear map of digital marketing.",
    art: "funnel",
    accent: ["#2F7BFF", "#8B5CF6"],
  },
  {
    slug: "video-editing",
    name: "Video Editing",
    category: "Creative",
    price: 12,
    description:
      "Turn raw footage into polished stories. Learn the rhythm of cutting, pacing, titles, audio and finishing touches.",
    overview:
      "This course walks through the creative and practical sides of editing: organising footage, shaping a story on the timeline, working with sound and text, and exporting a clean final video.",
    focus: [
      "Organising clips and building a timeline",
      "Cutting, pacing and storytelling",
      "Titles, text and simple motion",
      "Audio balance and music",
      "Exporting for different platforms",
    ],
    audience: "Aspiring creators who want to edit their own videos with confidence.",
    art: "timeline",
    accent: ["#7C8CFF", "#C084FC"],
  },
  {
    slug: "reels-marketing",
    name: "Reels Marketing",
    category: "Social Media",
    price: 12,
    description:
      "Learn how short-form vertical video helps brands and creators get noticed — from ideas and hooks to posting with purpose.",
    overview:
      "Short videos are now a central way to be discovered online. This course explores how to plan reels, grab attention in the first moments, keep a consistent style and use them to support a brand or business.",
    focus: [
      "Planning short-form video ideas",
      "Writing strong opening hooks",
      "Simple filming and editing for vertical video",
      "Consistency and brand style",
      "Using reels to support a business goal",
    ],
    audience: "Creators, freelancers and small businesses who want to grow with short-form video.",
    art: "phone",
    accent: ["#F472B6", "#6366F1"],
  },
  {
    slug: "sales-marketing",
    name: "Sales Marketing",
    category: "Business",
    price: 12,
    description:
      "Understand how marketing and selling work together — from first impression to confident conversation and a thoughtful close.",
    overview:
      "A grounded introduction to selling in a modern, respectful way. You will look at how to understand a customer's needs, communicate value clearly and guide a conversation towards a decision.",
    focus: [
      "Understanding customer needs",
      "Communicating value clearly",
      "Handling questions and objections calmly",
      "Following up professionally",
      "Connecting marketing messages to sales",
    ],
    audience: "Anyone who wants to sell products or services with more confidence.",
    art: "growth",
    accent: ["#22D3EE", "#3B82F6"],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    category: "Technology",
    price: 12,
    description:
      "Discover how modern AI tools and automation can save time on repetitive work and help you do more with less effort.",
    overview:
      "An approachable look at using AI tools and simple automations in everyday work. You will learn how to think about tasks that can be automated, how to give tools clear instructions and how to use them responsibly.",
    focus: [
      "What AI tools can and cannot do",
      "Writing clear prompts and instructions",
      "Spotting tasks worth automating",
      "Connecting simple workflows",
      "Using AI responsibly and checking results",
    ],
    audience: "Curious beginners and professionals who want to work smarter with modern tools.",
    art: "circuit",
    accent: ["#A78BFA", "#38BDF8"],
  },
  {
    slug: "canva-graphics",
    name: "Canva Graphics",
    category: "Design",
    price: 12,
    description:
      "Create attractive posts, posters and presentations with Canva — no design background required.",
    overview:
      "This course introduces visual design through Canva. You will learn how to use templates wisely, arrange elements, choose colours and fonts, and produce clean graphics for social media and small businesses.",
    focus: [
      "Navigating Canva and its tools",
      "Layout, spacing and visual hierarchy",
      "Choosing colours and fonts",
      "Designing social posts and posters",
      "Exporting your finished designs",
    ],
    audience: "Beginners who want to make good-looking graphics quickly.",
    art: "layers",
    accent: ["#22D3EE", "#8B5CF6"],
  },
  {
    slug: "facebook-ads",
    name: "Facebook Ads",
    category: "Advertising",
    price: 12,
    description:
      "Learn the foundations of paid advertising on Facebook — audiences, creatives, budgets and how to read your results.",
    overview:
      "A practical introduction to running ads on Facebook. You will explore how campaigns are organised, how to define an audience, what makes an ad creative effective and how to review performance.",
    focus: [
      "Campaign structure and objectives",
      "Defining and targeting audiences",
      "Creating clear, engaging ad creatives",
      "Setting budgets sensibly",
      "Reading results and improving",
    ],
    audience: "Business owners and marketers who want to start with paid social advertising.",
    art: "target",
    accent: ["#3B82F6", "#6FE3FF"],
  },
  {
    slug: "excel",
    name: "Excel",
    category: "Office & Data",
    price: 12,
    description:
      "Get comfortable with spreadsheets — organise data, use formulas and build clear tables and charts with Microsoft Excel.",
    overview:
      "A step-by-step introduction to Microsoft Excel for study, work and business. You will practise entering and formatting data, using essential formulas and presenting information clearly.",
    focus: [
      "Worksheets, cells and formatting",
      "Essential formulas and functions",
      "Sorting and filtering data",
      "Creating simple charts",
      "Preparing tidy, shareable sheets",
    ],
    audience: "Students, office workers and business owners who work with numbers and lists.",
    art: "grid",
    accent: ["#34D399", "#10B981"],
  },
  {
    slug: "tally",
    name: "Tally",
    category: "Accounting",
    price: 12,
    description:
      "Understand everyday accounting with Tally — recording transactions, managing ledgers and keeping business records organised.",
    overview:
      "An introduction to accounting software with Tally. You will explore how business transactions are recorded, how ledgers and vouchers fit together and how organised records support better decisions.",
    focus: [
      "Setting up a company and ledgers",
      "Recording vouchers and transactions",
      "Understanding basic accounting terms",
      "Keeping records tidy and accurate",
      "Viewing and reading simple reports",
    ],
    audience: "Learners and small-business owners who want practical accounting skills.",
    art: "ledger",
    accent: ["#60A5FA", "#34D399"],
  },
  {
    slug: "ms-word",
    name: "MS Word",
    category: "Office & Data",
    price: 12,
    description:
      "Write and format professional documents with Microsoft Word — from simple letters to well-structured reports.",
    overview:
      "A practical course on creating clean, professional documents. You will learn formatting, styles, layout, tables and the small details that make a document look polished and easy to read.",
    focus: [
      "Typing, editing and formatting text",
      "Styles, headings and page layout",
      "Tables, lists and images",
      "Headers, footers and page numbers",
      "Preparing documents for print or sharing",
    ],
    audience: "Students and professionals who want confident everyday document skills.",
    art: "document",
    accent: ["#3B82F6", "#1E40AF"],
  },
  {
    slug: "typography",
    name: "Typography",
    category: "Design",
    price: 12,
    description:
      "Learn how letters shape meaning. Explore typefaces, spacing, hierarchy and pairing to make any design more elegant and readable.",
    overview:
      "A design-focused course on the craft of type. You will explore how typefaces carry personality, how spacing and hierarchy guide the reader and how to combine fonts with care.",
    focus: [
      "Typeface families and their character",
      "Spacing, alignment and readability",
      "Visual hierarchy with type",
      "Pairing fonts thoughtfully",
      "Using type in posters, social posts and logos",
    ],
    audience: "Designers, creators and anyone who wants their words to look better.",
    art: "type",
    accent: ["#E2E8F0", "#6FE3FF"],
  },
];

export const FREE_COURSE = COURSES[0];

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function formatPrice(price: number): string {
  return price === 0 ? "FREE" : `$${price}`;
}

export function neighbours(slug: string): { prev?: Course; next?: Course } {
  const i = COURSES.findIndex((c) => c.slug === slug);
  return { prev: i > 0 ? COURSES[i - 1] : undefined, next: i >= 0 ? COURSES[i + 1] : undefined };
}
