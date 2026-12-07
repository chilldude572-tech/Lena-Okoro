/**
 * Single source of truth for every word, link and image on the site.
 * Edit this file; no component needs to be touched for content changes.
 */

export const site = {
  name: "Lena Okoro",
  role: "Clarity & Content Coach",
  url: "https://lenaokoro.com",
  description:
    "Lena Okoro helps founders and creators build a clear point of view and a consistent content practice, without burnout.",
  email: "hello@lenaokoro.com",
  whatsapp: {
    number: "2348000000000", // international format, digits only
    display: "+234 800 000 0000",
    message: "Hello Lena, I would like to start a conversation about working together.",
  },
  location: "Lagos, working worldwide",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lenaokoro" },
    { label: "Instagram", href: "https://www.instagram.com/lenaokoro" },
  ],
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Kind words", href: "#words" },
] as const;

export const images = {
  portrait: {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    alt: "Portrait of Lena Okoro",
  },
  workspace: {
    src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80",
    alt: "A quiet desk with a notebook, laptop and coffee",
  },
} as const;

export const hero = {
  eyebrow: "Clarity & Content Coach",
  lead: "A clear point of view,",
  emphasis: "shared without burnout.",
  support:
    "I work with founders and creators who have plenty to say and too little time to say it well. Together we find the idea worth repeating, then build a rhythm you can keep.",
  cta: "Start a conversation",
  secondary: { label: "See how we work", href: "#work" },
  caption: "Currently booking for the next quarter",
} as const;

export const about = {
  eyebrow: "About",
  title: "Nine years of helping people say the true thing, simply.",
  paragraphs: [
    "I spent the first part of my career as an editor and brand strategist, shaping how companies speak. I learned that most communication problems are thinking problems: the message is not yet clear, so the content cannot be.",
    "Now I coach founders and creators one to one. We start with what you actually believe, then turn it into a practice that fits your real week, not an ideal one.",
  ],
  facts: [
    { value: "9 years", label: "in editorial and brand strategy" },
    { value: "140+", label: "founders and creators coached" },
    { value: "Lagos", label: "working with clients worldwide" },
  ],
} as const;

export const services = {
  eyebrow: "Work",
  title: "Three ways to work together",
  intro: "Each engagement is scoped in advance, with a clear start, a clear end and a clear outcome.",
  items: [
    {
      title: "Clarity Session",
      duration: "One 90-minute session",
      price: "$280",
      description:
        "A focused conversation to name your point of view, your audience and the one thing to say next.",
      features: ["Pre-session questionnaire", "Written summary and next steps", "Two weeks of email follow-up"],
      message: "Hello Lena, I am interested in a Clarity Session.",
    },
    {
      title: "Voice & Strategy Intensive",
      duration: "Four weeks, weekly sessions",
      price: "$1,600",
      description:
        "Define your positioning and voice, then build a content plan that suits your time and energy.",
      features: ["Positioning and voice document", "Ninety-day content framework", "Feedback on your first six pieces"],
      message: "Hello Lena, I am interested in the Voice & Strategy Intensive.",
    },
    {
      title: "Content Partnership",
      duration: "Three months, ongoing",
      price: "$4,200",
      description:
        "Steady, hands-on support while you publish, with a sounding board you can rely on every week.",
      features: ["Fortnightly coaching calls", "Editing and direction on your content", "Monthly review of what is working"],
      message: "Hello Lena, I am interested in the Content Partnership.",
    },
  ],
} as const;

export const approach = {
  eyebrow: "Approach",
  title: "Three principles behind every engagement",
  items: [
    {
      title: "Clarity before content",
      text: "Publishing more rarely fixes an unclear message. We settle what you stand for first, so everything after is easier to write.",
    },
    {
      title: "Systems over willpower",
      text: "A practice that depends on motivation will fail by March. We design routines around your real calendar and energy.",
    },
    {
      title: "Less, said well",
      text: "A smaller body of considered work builds more trust than constant output. We aim for fewer pieces that sound unmistakably like you.",
    },
  ],
} as const;

export const testimonials = {
  eyebrow: "Kind words",
  title: "What clients say",
  items: [
    {
      quote:
        "For two years I told people I was too busy to write. Lena showed me I had not decided what I wanted to say. Once I had, publishing became the easy part.",
      name: "Adaeze Nwosu",
      role: "Founder, Kora Health",
    },
    {
      quote:
        "She is precise without being rigid. Every session left me with fewer ideas and better ones.",
      name: "Tomás Herrera",
      role: "Independent consultant",
    },
    {
      quote:
        "I now publish twice a week and it no longer costs me my weekends. That alone was worth it.",
      name: "Imani Clarke",
      role: "Creator and newsletter writer",
    },
  ],
} as const;

export const contact = {
  eyebrow: "Contact",
  title: "Start a conversation.",
  text: "Tell me a little about where you are and what you would like to change. I reply personally, usually within one working day.",
  note: "No obligation. If I am not the right fit, I will say so and point you to someone who is.",
} as const;
