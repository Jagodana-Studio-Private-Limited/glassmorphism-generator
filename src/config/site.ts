export const siteConfig = {
  // ====== CUSTOMIZE THESE FOR EACH TOOL ======
  name: "Glassmorphism Generator",
  title: "Glassmorphism Generator - Create Beautiful Frosted Glass CSS Effects",
  description:
    "Free online glassmorphism CSS generator. Customize blur, transparency, border, and shadow to create stunning frosted glass UI effects. Live preview with one-click code copy.",
  url: "https://glassmorphism-generator.tools.jagodana.com",
  ogImage: "/opengraph-image",

  // Header
  headerIcon: "Layers", // lucide-react icon name
  // Brand gradient colors for Tailwind are in globals.css (--brand / --brand-accent)
  // Use text-brand, from-brand, to-brand-accent etc. in components
  brandAccentColor: "#a855f7", // hex accent for OG image gradient (must match --brand-accent in globals.css)

  // SEO
  keywords: [
    "glassmorphism generator",
    "frosted glass css",
    "glassmorphism css",
    "glass effect generator",
    "backdrop filter generator",
    "css glass effect",
    "frosted glass ui",
    "glassmorphism design tool",
  ],
  applicationCategory: "DesignApplication",

  // Theme
  themeColor: "#6366f1", // used in manifest and meta tags

  // Branding
  creator: "Jagodana",
  creatorUrl: "https://jagodana.com",
  twitterHandle: "@jagodana",

  // Social Profiles (for Organization schema sameAs)
  socialProfiles: [
    "https://twitter.com/jagodana",
    // Add more: LinkedIn, YouTube, etc.
  ],

  // Links
  links: {
    github:
      "https://github.com/Jagodana-Studio-Private-Limited/glassmorphism-generator",
    website: "https://jagodana.com",
  },

  // Footer
  footer: {
    about:
      "Glassmorphism Generator helps designers and developers create stunning frosted glass CSS effects instantly. Customize every parameter and copy the code with one click.",
    featuresTitle: "Features",
    features: [
      "Live glass effect preview",
      "Customizable blur & opacity",
      "One-click CSS copy",
      "Tailwind CSS export",
    ],
  },

  // Hero Section
  hero: {
    badge: "Free Glassmorphism Tool",
    titleLine1: "Create Stunning",
    titleGradient: "Frosted Glass Effects",
    subtitle:
      "Design beautiful glassmorphism UI components with live preview. Customize blur, transparency, borders, and shadows — then copy the CSS with one click.",
  },

  // Feature Cards (shown on homepage)
  featureCards: [
    {
      icon: "👁️",
      title: "Live Preview",
      description:
        "See your glass effect update in real-time as you adjust blur, opacity, and other parameters.",
    },
    {
      icon: "🎨",
      title: "Fully Customizable",
      description:
        "Control blur intensity, background opacity, border radius, border width, and shadow with intuitive sliders.",
    },
    {
      icon: "📋",
      title: "One-Click Copy",
      description:
        "Export your glassmorphism effect as plain CSS or approximate Tailwind utility classes instantly.",
    },
  ],

  // Related Tools (cross-linking to sibling Jagodana tools for internal SEO)
  relatedTools: [
    {
      name: "Favicon Generator",
      url: "https://favicon-generator.jagodana.com",
      icon: "🎨",
      description: "Generate all favicon sizes + manifest from any image.",
    },
    {
      name: "Sitemap Checker",
      url: "https://sitemap-checker.jagodana.com",
      icon: "🔍",
      description: "Discover and validate sitemaps on any website.",
    },
    {
      name: "Regex Playground",
      url: "https://regex-playground.jagodana.com",
      icon: "🧪",
      description: "Build, test & debug regular expressions in real-time.",
    },
    {
      name: "Screenshot Beautifier",
      url: "https://screenshot-beautifier.jagodana.com",
      icon: "📸",
      description: "Transform screenshots into beautiful images.",
    },
    {
      name: "Color Palette Explorer",
      url: "https://color-palette-explorer.jagodana.com",
      icon: "🎭",
      description: "Extract color palettes from any image.",
    },
    {
      name: "Logo Maker",
      url: "https://logo-maker.jagodana.com",
      icon: "✏️",
      description: "Create a professional logo in 60 seconds.",
    },
  ],

  // HowTo Steps (drives HowTo JSON-LD schema for rich results)
  howToSteps: [
    {
      name: "Adjust Glass Parameters",
      text: "Use the sliders to set blur amount, background opacity, border radius, and border width to achieve your desired frosted glass look.",
      url: "",
    },
    {
      name: "Choose a Background",
      text: "Toggle between gradient, mesh, and solid backgrounds to preview your glass effect against different scenes.",
      url: "",
    },
    {
      name: "Preview the Effect",
      text: "See the live glassmorphism effect update instantly in the preview panel as you tweak each parameter.",
      url: "",
    },
    {
      name: "Copy the CSS",
      text: "Click 'Copy CSS' to copy the generated CSS code, or 'Copy Tailwind' for approximate Tailwind utility classes, ready to paste into your project.",
      url: "",
    },
  ],
  howToTotalTime: "PT2M", // ISO 8601 duration (e.g., PT2M = 2 minutes)

  // FAQ (drives both the FAQ UI section and FAQPage JSON-LD schema)
  faq: [
    {
      question: "What is glassmorphism?",
      answer:
        "Glassmorphism is a UI design trend that creates a frosted-glass effect using CSS backdrop-filter, semi-transparent backgrounds, and subtle borders. It gives elements the appearance of frosted glass layered over colorful backgrounds.",
    },
    {
      question: "What CSS properties does glassmorphism use?",
      answer:
        "Glassmorphism primarily uses `backdrop-filter: blur()` for the frosted effect, `background: rgba()` for transparency, `border` with semi-transparent colors, and `box-shadow` for depth. Our generator produces all of these automatically.",
    },
    {
      question: "Is glassmorphism supported in all browsers?",
      answer:
        "The `backdrop-filter` property is supported in all modern browsers including Chrome, Firefox, Safari, and Edge. For older browsers, the glass element will fall back to a semi-transparent background without the blur effect.",
    },
    {
      question: "Can I use the generated CSS in Tailwind CSS projects?",
      answer:
        "Yes! Use the 'Copy Tailwind' button to get approximate Tailwind utility classes. For `backdrop-filter` you may need to enable it in your Tailwind config if using v2, but it's built-in from Tailwind v3 onwards.",
    },
    {
      question: "Is this tool free to use?",
      answer:
        "Absolutely. The Glassmorphism Generator is 100% free, runs entirely in your browser, and requires no sign-up. Your design data never leaves your device.",
    },
  ],

  // ====== PAGES (for sitemap + per-page SEO) ======
  // Add every route here. Sitemap and generatePageMetadata() read from this.
  pages: {
    "/": {
      title:
        "Glassmorphism Generator - Create Beautiful Frosted Glass CSS Effects",
      description:
        "Free online glassmorphism CSS generator. Customize blur, transparency, border, and shadow to create stunning frosted glass UI effects. Live preview with one-click code copy.",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
