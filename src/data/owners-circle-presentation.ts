export interface PresentationLink {
  label: string
  url: string
  description: string
  tag?: string
}

export interface MindsetStage {
  stage: number
  label: string
  level: string
  prompt: string
  mindset: string
  whatHappens: string
  cognitiveLoad: string
}

export interface LandscapeItem {
  name: string
  maker: string
  summary: string
  url: string
  highlight?: string
}

export interface LandscapeCategory {
  id: "models" | "harnesses" | "tools" | "bots"
  label: string
  tagline: string
  description: string
  items: LandscapeItem[]
}

export interface SmallBusinessUseCase {
  title: string
  category: string
  before: string
  after: string
  demoStatus: "ready-for-demo" | "concept"
  demoPlaceholderNote?: string
}

export interface MythReality {
  myth: string
  reality: string
  takeaway: string
}

export interface PresentationSectionMeta {
  id: string
  navLabel: string
  eyebrow: string
  title: string
  subtitle: string
  talkingPoints: string[]
  links: PresentationLink[]
}

/**
 * Presentation color palette:
 * - ocean:      #2D77A6 (Primary blue — structure, trust, interactive controls)
 * - sky:        #88C9F2 (Sky blue — highlights, soft tints, badges)
 * - leaf:       #55A603 (Vibrant green — growth, Level 3 delegation, positive wonder)
 * - espresso:   #401F02 (Deep brown — rich typography, presenter mode, dark surfaces)
 * - copper:     #BF7449 (Warm terracotta — callouts, caveats, warm accents)
 */
export const presentationPalette = {
  ocean: "#2D77A6",
  sky: "#88C9F2",
  leaf: "#55A603",
  espresso: "#401F02",
  copper: "#BF7449",
} as const

export const presentationConfig = {
  title: "Applying Today’s AI",
  themePhrase: "Offloading Cognitive Workload",
  tagline:
    "Moving past glorified search — a practical tour of today’s AI landscape, real small-business workflows, and why the future is worth getting excited about.",
  /**
   * Drop an image into `public/images/` (for example `/images/ownerscircle-hero.png`)
   * and set `src` here to replace the centered placeholder at the top of the presentation.
   */
  heroImage: {
    src: null as string | null,
    alt: "Applying Today’s AI — Presentation Visual",
    placeholderTitle: "Opening Visual Placeholder",
    placeholderHint:
      "Add your image to public/images/ and set heroImage.src in src/data/owners-circle-presentation.ts",
  },
  speaker: {
    name: "Casey Kriutzfield",
    role: "Artificial Intelligence Consultant",
    bio: "Casey Kriutzfield is an artificial intelligence consultant at Microsoft with more than 20 years of experience helping organizations solve complex business challenges through technology. His expertise spans artificial intelligence, cloud architecture, and software development, with experience serving government and financial technology clients. As a speaker and educator, Casey makes complex technical concepts approachable, helping audiences translate emerging AI capabilities into practical solutions.",
  },
  disclaimer: {
    title: "Independent Views Disclaimer",
    text: "While I work for Microsoft and will highlight some of the benefits of Microsoft Copilot during this session, the views, opinions, demos, and recommendations shared here are strictly my own. This presentation does not represent the views of my employer and should not be considered official or unofficial Microsoft content.",
  },
}

export const mindsetStages: MindsetStage[] = [
  {
    stage: 1,
    label: "Stage 1 · Glorified Search",
    level: "Where most people start",
    prompt: "“Is Outlook down?”",
    mindset: "Treating AI like a slightly smarter search box.",
    whatHappens:
      "You get a one-off answer (or a stale guess), and you’re still stuck refreshing status pages, checking social feeds, and figuring out what to do next.",
    cognitiveLoad: "High — you still own the monitoring, verification, and next step.",
  },
  {
    stage: 2,
    label: "Stage 2 · Guided Problem Solving",
    level: "Using AI as a coach",
    prompt: "“How can I check if Outlook is down?”",
    mindset: "Asking AI to teach you the process instead of just giving a fact.",
    whatHappens:
      "AI walks you through Microsoft’s Service Health portal, DownDetector, and local network checks. Better — but you are still doing all the clicking and checking.",
    cognitiveLoad: "Medium — AI removes guesswork, but you still execute the work.",
  },
  {
    stage: 3,
    label: "Stage 3 · Offloading Cognitive Workload",
    level: "Where the real leverage lives",
    prompt: "“Tell me when Outlook is back up.”",
    mindset: "Delegating monitoring, follow-up, and synthesis to an agent.",
    whatHappens:
      "You hand off the mental tab completely. An AI agent watches the status, filters the noise, and taps you on the shoulder only when action is needed.",
    cognitiveLoad: "Low — your brain stays on high-value decisions, not background chores.",
  },
]

export const landscapeCategories: LandscapeCategory[] = [
  {
    id: "models",
    label: "Frontier Models",
    tagline: "The reasoning engines underneath everything",
    description:
      "Different labs optimize for different strengths — writing, coding, reasoning, multimodal vision, real-time web context, and enterprise integration. You don’t have to pick just one.",
    items: [
      {
        name: "ChatGPT",
        maker: "OpenAI",
        summary: "Broad everyday assistant with voice, deep research, image generation, and custom GPTs.",
        url: "https://chatgpt.com",
        highlight: "Household default",
      },
      {
        name: "Claude",
        maker: "Anthropic",
        summary: "Known for clear writing, nuanced reasoning, document synthesis, and agentic coding/work.",
        url: "https://claude.ai",
        highlight: "Strong writing & reasoning",
      },
      {
        name: "Gemini",
        maker: "Google",
        summary: "Deeply connected to Google Workspace, massive context windows, and multimodal understanding.",
        url: "https://gemini.google.com",
        highlight: "Google ecosystem",
      },
      {
        name: "Grok",
        maker: "xAI",
        summary: "Fast iteration with real-time public web and X context for breaking news and trends.",
        url: "https://grok.com",
        highlight: "Real-time pulse",
      },
      {
        name: "Microsoft Copilot",
        maker: "Microsoft",
        summary: "Brings AI directly into Word, Excel, PowerPoint, Outlook, and Teams with business data boundaries.",
        url: "https://copilot.microsoft.com",
        highlight: "M365 workflow",
      },
    ],
  },
  {
    id: "harnesses",
    label: "Harnesses",
    tagline: "Where models stop talking and start working",
    description:
      "A model alone is just a brain in a jar. A harness gives it eyes, hands, memory, and a workspace — turning chat into web research, file editing, and computer use.",
    items: [
      {
        name: "AI Search & Deep Research",
        maker: "Perplexity · ChatGPT · Gemini",
        summary: "Multi-step web research that reads dozens of sources and delivers a cited brief instead of ten blue links.",
        url: "https://www.perplexity.ai",
        highlight: "Research in minutes",
      },
      {
        name: "Cowork & Computer Use",
        maker: "Claude · OpenAI · Microsoft",
        summary: "Harnesses that read local folders, operate browsers, fill forms, and complete multi-step desktop workflows alongside you.",
        url: "https://claude.ai/download",
        highlight: "Hands on the keyboard",
      },
      {
        name: "Microsoft 365 Copilot & Researcher",
        maker: "Microsoft",
        summary: "Harnesses grounded directly in your emails, meetings, spreadsheets, and SharePoint files.",
        url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
        highlight: "Grounded in your work",
      },
      {
        name: "Coding & Builder Harnesses",
        maker: "GitHub Copilot · Cursor · Claude Code",
        summary: "Turn plain-English ideas into working internal tools, calculators, and websites — like this presentation.",
        url: "https://github.com/features/copilot",
        highlight: "Build software faster",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools, Connectors & Skills",
    tagline: "Plugging AI into your actual business systems",
    description:
      "Copy-pasting into a chat box is temporary. Connectors, plugins, MCP servers, and reusable skills let AI read your real data and follow your repeatable playbooks.",
    items: [
      {
        name: "Model Context Protocol (MCP)",
        maker: "Open Standard",
        summary: "The “USB-C port” for AI — a standard way to connect models safely to CRMs, calendars, databases, and apps.",
        url: "https://modelcontextprotocol.io",
        highlight: "Universal connectors",
      },
      {
        name: "Workspace Connectors & Plugins",
        maker: "M365 · Google · Slack · HubSpot",
        summary: "Let your assistant pull live context from email, calendars, tickets, and accounting tools without manual exports.",
        url: "https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/",
        highlight: "No more copy-paste",
      },
      {
        name: "Skills, Custom GPTs & Instructions",
        maker: "Cross-platform pattern",
        summary: "Package your SOPs, brand voice, and checklists once so AI applies your exact standards every single time.",
        url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview",
        highlight: "Repeatable playbooks",
      },
    ],
  },
  {
    id: "bots",
    label: "Bot & Agent Platforms",
    tagline: "Always-on digital teammates",
    description:
      "The newest wave moves beyond interactive chat to scheduled, event-driven, and messaging-native bots that run in the background and report back when something matters.",
    items: [
      {
        name: "Personal & Messaging Bot Platforms",
        maker: "OpenClaw & Emerging Agent Runtimes",
        summary: "Always-on personal assistants reachable via chat/SMS that watch tasks, run tools, and proactively ping you.",
        url: "https://openclaw.ai",
        highlight: "Proactive check-ins",
      },
      {
        name: "Microsoft Copilot Studio",
        maker: "Microsoft",
        summary: "Build custom business agents with triggers, approvals, and connectors across Teams, web, and M365.",
        url: "https://www.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio",
        highlight: "Enterprise & SMB agents",
      },
      {
        name: "Workflow Automation + AI",
        maker: "n8n · Make · Zapier",
        summary: "Connect webhooks, email, forms, and AI steps to automate lead triage, invoicing, and daily briefings.",
        url: "https://n8n.io",
        highlight: "Event-driven ops",
      },
    ],
  },
]

export const smallBusinessUseCases: SmallBusinessUseCase[] = [
  {
    title: "Inbox, Meeting & Follow-Up Triage",
    category: "Operations",
    before: "Spending 90 minutes each morning sorting threads and rewriting meeting recaps.",
    after: "AI summarizes urgent threads, drafts replies in your voice, and extracts action items with owners.",
    demoStatus: "ready-for-demo",
    demoPlaceholderNote: "Demo slot ready — wire up live walkthrough next.",
  },
  {
    title: "Proposals, Quotes & Scope Drafting",
    category: "Sales & Growth",
    before: "Staring at a blank page or hunting through old PDFs to assemble a client proposal.",
    after: "Feed call notes + past winning templates to generate a tailored first draft in minutes.",
    demoStatus: "ready-for-demo",
    demoPlaceholderNote: "Demo slot ready — ideal for showing a reusable skill/template.",
  },
  {
    title: "Contract, Vendor & Policy Review",
    category: "Risk & Admin",
    before: "Skimming 30-page vendor agreements late at night hoping you didn’t miss an auto-renewal clause.",
    after: "Instant plain-English risk summary, red-flag clauses, and questions to ask your attorney.",
    demoStatus: "concept",
  },
  {
    title: "Customer Intake & 24/7 FAQ Triage",
    category: "Customer Experience",
    before: "Leads wait hours for basic answers or get lost between web forms, email, and voicemails.",
    after: "An AI intake assistant answers routine questions accurately and books qualified calls automatically.",
    demoStatus: "ready-for-demo",
    demoPlaceholderNote: "Demo slot ready — great showcase for connectors / bot platforms.",
  },
  {
    title: "Spreadsheet & Financial Pulse Checks",
    category: "Finance",
    before: "Exporting CSVs and wrestling with pivot tables just to spot margin drift or slow payers.",
    after: "Ask plain-English questions against your numbers to surface anomalies, trends, and cash-flow risks.",
    demoStatus: "concept",
  },
  {
    title: "SOPs & Onboarding Playbooks",
    category: "Team Scale",
    before: "Critical processes live only in the owner’s head.",
    after: "Record a 5-minute voice walkthrough and turn it into a step-by-step SOP, checklist, and training quiz.",
    demoStatus: "concept",
  },
]

export const excitesList = [
  {
    title: "Small teams with enterprise leverage",
    detail: "A 5-person company can now research, design, automate, and ship at a level that used to require whole departments.",
  },
  {
    title: "Software tailored to one business",
    detail: "Instead of forcing your workflow into rigid SaaS tools, you can build small custom apps and automations in an afternoon.",
  },
  {
    title: "Less drudgery, more human judgment",
    detail: "Offloading repetitive cognitive overhead frees owners to spend time on customers, relationships, and strategy.",
  },
  {
    title: "Faster learning curves for everyone",
    detail: "Having a patient, on-demand tutor lowers the barrier to understanding finance, legal terms, marketing, and tech.",
  },
]

export const worriesList = [
  {
    title: "Confident wrong answers & blind trust",
    detail: "AI can sound completely authoritative while hallucinating — human verification and clear guardrails still matter.",
  },
  {
    title: "Data privacy & shadow AI",
    detail: "Pasting sensitive customer or financial data into unmanaged free tools creates real business risk.",
  },
  {
    title: "Cognitive atrophy if we stop thinking",
    detail: "There’s a big difference between offloading busywork and outsourcing your core judgment and taste.",
  },
  {
    title: "Noise, scams & trust erosion",
    detail: "Deepfakes, polished phishing, and AI-generated spam mean skepticism and authentication matter more than ever.",
  },
]

export const mythsAndRealities: MythReality[] = [
  {
    myth: "“AI is going to kill us all / wake up like Sci-Fi.”",
    reality:
      "Today’s AI systems are powerful pattern and reasoning engines, not conscious beings with desires or survival instincts.",
    takeaway:
      "The real risks today are practical — security, misuse, reliability, and over-reliance — not rogue Hollywood robots.",
  },
  {
    myth: "“Massive overnight job loss is inevitable for everyone.”",
    reality:
      "Tasks are changing far faster than entire jobs disappear. Roles evolve around judgment, accountability, and human trust.",
    takeaway:
      "The biggest divide isn’t AI vs. humans — it’s people and businesses who learn to delegate to AI vs. those who ignore it.",
  },
  {
    myth: "“You have to be technical or know how to code to benefit.”",
    reality:
      "Plain English is now the primary interface. Clear communication and domain expertise beat technical jargon.",
    takeaway:
      "If you know how to explain a task to a smart new hire, you already have the #1 skill for using AI well.",
  },
]

export const wonderPillars = [
  {
    title: "From Tools You Operate → Teammates You Direct",
    description:
      "Software is shifting from buttons and menus to intent and outcomes. You describe the goal; systems coordinate the steps.",
  },
  {
    title: "Your Taste & Relationships Become More Valuable",
    description:
      "When execution gets cheaper and faster, what stands out is trust, reputation, local context, and knowing what actually matters to your customers.",
  },
  {
    title: "Experimentation Gets Almost Free",
    description:
      "Testing a new service, marketing angle, or internal tool won’t take six months and $50k — you can prototype on Tuesday and learn by Friday.",
  },
]

export const presentationSections: PresentationSectionMeta[] = [
  {
    id: "overview",
    navLabel: "Overview",
    eyebrow: "Interactive Session",
    title: "Applying Today’s AI",
    subtitle: "Offloading Cognitive Workload",
    talkingPoints: [
      "Welcome everyone — open the QR code modal so attendees can pull this page up on their phones or laptops and keep all the links.",
      "Quick show of hands: who uses ChatGPT, Copilot, or another AI tool at least once a week? Who feels like they’re only scratching the surface?",
      "Set the frame: this isn’t a technical lecture or a hype pitch — it’s a practical map of what’s real right now and how to shift how you think about it.",
      "Briefly note the disclaimer: I work at Microsoft and love what Copilot does, but today is my own independent perspective across the whole landscape.",
    ],
    links: [
      {
        label: "ChatGPT",
        url: "https://chatgpt.com",
        description: "OpenAI’s flagship assistant",
        tag: "Model",
      },
      {
        label: "Claude",
        url: "https://claude.ai",
        description: "Anthropic’s assistant & Cowork",
        tag: "Model",
      },
      {
        label: "Microsoft Copilot",
        url: "https://copilot.microsoft.com",
        description: "AI across web & Microsoft 365",
        tag: "Model",
      },
    ],
  },
  {
    id: "mindset",
    navLabel: "Mindset Shift",
    eyebrow: "01 · The Core Theme",
    title: "Offloading Cognitive Workload",
    subtitle:
      "Most people are using AI as a glorified search engine — and they aren’t using it nearly enough. The breakthrough happens when you change what you ask.",
    talkingPoints: [
      "Walk through the three stages using the Outlook example — click each stage live on screen to build the contrast.",
      "Stage 1 ('Is Outlook down?'): glorified search. You still carry the mental load.",
      "Stage 2 ('How can I check if Outlook is down?'): better! You’re using AI as a tutor/guide, but you’re still doing the work.",
      "Stage 3 ('Tell me when Outlook is back up.'): THIS is the mindset shift — offloading cognitive workload so your brain isn’t holding 20 open background tabs.",
      "Ask the room: what’s one recurring mental tab in your week that you’d love to hand off completely?",
    ],
    links: [
      {
        label: "OpenAI Prompting Guide",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        description: "Practical patterns for moving beyond one-line queries",
        tag: "Guide",
      },
      {
        label: "Anthropic Prompt Library",
        url: "https://docs.anthropic.com/en/prompt-library/library",
        description: "Real examples of delegating structured work",
        tag: "Examples",
      },
    ],
  },
  {
    id: "landscape",
    navLabel: "AI Landscape",
    eyebrow: "02 · Where AI Is Right Now",
    title: "Models, Harnesses, Tools & Bot Platforms",
    subtitle:
      "The AI ecosystem makes a lot more sense once you separate the brain (model), the body (harness), the hands (tools/connectors), and the always-on agents (bot platforms).",
    talkingPoints: [
      "Use the 4 tabs to walk through the stack cleanly without overwhelming the room.",
      "Models: Gemini, Grok, Claude, ChatGPT, Copilot — they’re all strong; the differences are flavor, ecosystem, and workflow fit.",
      "Harnesses: this is where the biggest jump happened recently — AI search, deep research, cowork, and computer use.",
      "Tools: plugins, connectors (MCP), and reusable skills turn one-off chats into repeatable business workflows.",
      "Bot platforms: highlight the newest wave of always-on personal and business bots that proactively act and report back.",
    ],
    links: [
      {
        label: "ChatGPT",
        url: "https://chatgpt.com",
        description: "OpenAI",
        tag: "Model",
      },
      {
        label: "Claude",
        url: "https://claude.ai",
        description: "Anthropic",
        tag: "Model",
      },
      {
        label: "Gemini",
        url: "https://gemini.google.com",
        description: "Google",
        tag: "Model",
      },
      {
        label: "Grok",
        url: "https://grok.com",
        description: "xAI",
        tag: "Model",
      },
      {
        label: "Model Context Protocol (MCP)",
        url: "https://modelcontextprotocol.io",
        description: "Open standard for connecting AI to tools and data",
        tag: "Tools",
      },
      {
        label: "Perplexity",
        url: "https://www.perplexity.ai",
        description: "Citation-first AI search & deep research",
        tag: "Harness",
      },
    ],
  },
  {
    id: "small-business",
    navLabel: "Small Business",
    eyebrow: "03 · Practical Application",
    title: "Real Use Cases for Small Businesses",
    subtitle:
      "You don’t need an enterprise IT budget to get real ROI. Start with high-friction, repeatable cognitive chores.",
    talkingPoints: [
      "Ground this in everyday owner reality: wearing 10 hats, never enough hours, constant context switching.",
      "Point out the 'Live Demo Slot' cards — transition into live demos here as we build them out.",
      "Emphasize starting small: pick ONE annoying weekly workflow (proposals, meeting follow-ups, vendor review) and build a repeatable habit around it.",
      "Highlight where Microsoft Copilot shines for M365 shops (already inside Outlook, Teams, Word, Excel with business data protection).",
    ],
    links: [
      {
        label: "Microsoft 365 Copilot for Business",
        url: "https://www.microsoft.com/en-us/microsoft-365/copilot/business",
        description: "AI built directly into Word, Excel, Outlook, and Teams",
        tag: "SMB",
      },
      {
        label: "n8n Workflow Automation",
        url: "https://n8n.io",
        description: "Connect forms, email, CRMs, and AI agents",
        tag: "Automation",
      },
      {
        label: "Zapier AI",
        url: "https://zapier.com/ai",
        description: "No-code automations for small teams",
        tag: "Automation",
      },
    ],
  },
  {
    id: "reality-check",
    navLabel: "Excites & Worries",
    eyebrow: "04 · Clear-Eyed Perspective",
    title: "What Excites Me, What Worries Me & Demystifying the Rumors",
    subtitle:
      "Skipping both blind hype and sci-fi panic — what’s genuinely exciting, what deserves caution, and separating rumors from reality.",
    talkingPoints: [
      "Share personal candor: people trust a speaker who tells them what worries them, not just a highlight reel.",
      "What excites me: small teams getting huge leverage, custom micro-software, offloading drudgery.",
      "What worries me: blind trust in hallucinations, shadow AI with private client data, and forgetting to keep our own critical thinking sharp.",
      "Walk through the Myth vs. Reality cards to take the fear out of the room ('kill us all', 'massive overnight job loss', 'need to be a coder').",
    ],
    links: [
      {
        label: "NIST AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        description: "Practical, grounded framework for thinking about AI risks",
        tag: "Trust",
      },
      {
        label: "One Useful Thing (Ethan Mollick)",
        url: "https://www.oneusefulthing.org",
        description: "Grounded, research-backed writing on practical AI adoption",
        tag: "Reading",
      },
    ],
  },
  {
    id: "future",
    navLabel: "Looking Ahead",
    eyebrow: "05 · Positive Wonder",
    title: "Imagining What’s Next",
    subtitle:
      "Things are going to change drastically — and for curious, adaptable business owners, that’s an extraordinary opportunity.",
    talkingPoints: [
      "End on positive wonder, not anxiety. Pause and invite the audience to imagine their business 2–3 years from now.",
      "Highlight the shift from operating tools to directing outcomes — and why human relationships, trust, and taste become MORE valuable, not less.",
      "Challenge for Monday morning: pick one task where you usually ask 'Is X done?' or 'How do I do X?' and experiment with offloading it.",
      "Open the floor for Q&A — remind them the page URL stays live with all links and upcoming demo resources.",
    ],
    links: [
      {
        label: "Future of Work Report (Microsoft)",
        url: "https://www.microsoft.com/en-us/worklab",
        description: "Ongoing research on how AI reshapes everyday work",
        tag: "Research",
      },
    ],
  },
  {
    id: "about",
    navLabel: "About Casey",
    eyebrow: "Speaker & Disclosure",
    title: "About the Speaker",
    subtitle: "Professional biography and independent views disclaimer.",
    talkingPoints: [
      "Use this section if anyone wants your bio for follow-up or introductions, and reiterate the Microsoft independent views disclaimer clearly.",
    ],
    links: [
      {
        label: "LinkedIn — Casey Kriutzfield",
        url: "https://www.linkedin.com/in/caseykriutzfield",
        description: "Connect after the session",
        tag: "Connect",
      },
    ],
  },
]
