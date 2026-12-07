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

export interface LandscapeScreenshot {
  name: string
  category: string
  caption: string
  imageUrl: string
}

export interface LandscapeCategory {
  id: "models" | "computer-use" | "tools" | "bots" | "coding"
  label: string
  tagline: string
  description: string
  comparisonCallout?: {
    title: string
    points: { label: string; detail: string }[]
  }
  exampleScreenshots?: {
    title: string
    subtitle: string
    items: LandscapeScreenshot[]
  }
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

export interface FeaturedXPost {
  authorName: string
  handle: string
  initials: string
  date: string
  paragraphs: string[]
  url: string
  contextLabel: string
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
    src: "https://caseyfielessa.blob.core.windows.net/general/computer_future.jpg" as string | null,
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
    id: "computer-use",
    label: "Computer Use",
    tagline: "Where AI stops advising and starts operating your workspace",
    description:
      "Instead of you copy-pasting between tabs, Computer Use tools take an outcome, operate apps and files across multi-step workflows, and return finished work. OpenAI and Gemini don’t have a comparable product yet, so today’s spotlight is on these three.",
    items: [
      {
        name: "Microsoft Copilot Cowork",
        maker: "Microsoft",
        summary:
          "Plans and executes multi-step tasks grounded in your M365 emails, meetings, files, and calendar—pausing for your approval at key checkpoints.",
        url: "https://www.microsoft.com/en/copilot/features/cowork",
        highlight: "Grounded in Microsoft 365",
      },
      {
        name: "Claude Cowork",
        maker: "Anthropic",
        summary:
          "Works directly with your local folders, documents, and connected apps on desktop to organize, draft, and complete multi-step knowledge work alongside you.",
        url: "https://claude.ai/download",
        highlight: "Desktop & local files",
      },
      {
        name: "Perplexity Computer",
        maker: "Perplexity",
        summary:
          "A general-purpose digital worker that operates the same interfaces you do—running long-horizon web and app workflows from research to finished deliverables.",
        url: "https://www.perplexity.ai/products/computer",
        highlight: "Long-running web & app workflows",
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
    exampleScreenshots: {
      title: "Example Business Connectors & Plugins",
      subtitle:
        "Real connectors small businesses can plug directly into AI today — click any screenshot to enlarge it on screen.",
      items: [
        {
          name: "Gmail",
          category: "Email & Comms",
          caption: "Search threads, draft replies, and surface urgent messages without manual copy-paste.",
          imageUrl: "https://caseyfielessa.blob.core.windows.net/general/gmail.png",
        },
        {
          name: "Microsoft 365",
          category: "Productivity Suite",
          caption: "Connect Outlook, Teams, SharePoint, Word, and Excel directly into your AI workflows.",
          imageUrl: "https://caseyfielessa.blob.core.windows.net/general/m365.png",
        },
        {
          name: "QuickBooks",
          category: "Accounting & Finance",
          caption: "Pull invoices, expenses, and financial snapshots for fast plain-English pulse checks.",
          imageUrl: "https://caseyfielessa.blob.core.windows.net/general/quickbooks.png",
        },
        {
          name: "LegalZoom",
          category: "Legal & Compliance",
          caption: "Streamline business filings, legal templates, and compliance workflows.",
          imageUrl: "https://caseyfielessa.blob.core.windows.net/general/legalzoom.png",
        },
        {
          name: "WordPress",
          category: "Website & Content",
          caption: "Draft, update, and publish posts or site updates directly from your assistant.",
          imageUrl: "https://caseyfielessa.blob.core.windows.net/general/wordpress.png",
        },
      ],
    },
  },
  {
    id: "bots",
    label: "Bot & Agent Platforms",
    tagline: "Always-on proactive teammates",
    description:
      "The newest wave moves beyond interactive chat and one-off computer sessions to persistent, always-on agents with their own cloud environments that keep working after you close the window.",
    comparisonCallout: {
      title: "How Bot Platforms Are Different",
      points: [
        {
          label: "vs. Traditional Chat",
          detail:
            "Chat waits for your prompt and goes idle when you close the tab. Bot platforms stay always-on in the background, track ongoing projects, and proactively message you first.",
        },
        {
          label: "vs. Computer Use",
          detail:
            "Computer Use focuses on executing a defined multi-step task inside your workspace. Bot platforms act as persistent, messaging-native teammates (via Slack, SMS, WhatsApp, or mobile) with their own cloud computer—checking in only when your approval or judgment is needed.",
        },
      ],
    },
    items: [
      {
        name: "Grok Bot",
        maker: "xAI",
        summary:
          "Always-on Grok-backed agents assigned to focused ongoing briefs, with a live cloud computer you can watch and take control of anytime.",
        url: "https://grok.com",
        highlight: "Focused ongoing briefs",
      },
      {
        name: "OpenAI Dots",
        maker: "OpenAI",
        summary:
          "Proactive always-on assistants inside ChatGPT that work across your connected apps and can be reached in ChatGPT, Slack, voice, or text.",
        url: "https://chatgpt.com/dots",
        highlight: "Reachable in Slack & text",
      },
      {
        name: "Claude Duet",
        maker: "Anthropic",
        summary:
          "An always-on agent with its own cloud computer and ongoing voice/text thread—proactively sending morning briefs and asking before sensitive actions.",
        url: "https://claude.ai",
        highlight: "Proactive ongoing thread",
      },
      {
        name: "Meta Muse",
        maker: "Meta",
        summary:
          "An approachable always-on personal and small-business agent accessible via the Muse app, web, or WhatsApp, running in a dedicated secure VM.",
        url: "https://muse.ai",
        highlight: "Built for everyday & SMB use",
      },
    ],
  },
  {
    id: "coding",
    label: "Coding Harnesses",
    tagline: "Building software & internal tools in plain English",
    description:
      "Agentic coding harnesses plan, write, test, and ship real software across editors, terminals, and browsers—making custom internal tools and websites (like this presentation) accessible in hours instead of months.",
    items: [
      {
        name: "GitHub Copilot",
        maker: "GitHub / Microsoft",
        summary:
          "End-to-end coding agent and IDE/CLI partner integrated with GitHub repositories, pull requests, and enterprise workflows.",
        url: "https://github.com/features/copilot",
        highlight: "GitHub-native",
      },
      {
        name: "Claude Code",
        maker: "Anthropic",
        summary:
          "Agentic coding harness in your terminal, IDE, and desktop that reads entire codebases, runs commands, and ships multi-file changes.",
        url: "https://claude.com/docs",
        highlight: "Deep codebase reasoning",
      },
      {
        name: "OpenAI Codex",
        maker: "OpenAI",
        summary:
          "Cloud and local software engineering agent that tackles features, bug fixes, and PRs in parallel sandboxed environments.",
        url: "https://openai.com/codex",
        highlight: "Parallel cloud engineering",
      },
      {
        name: "Google Antigravity",
        maker: "Google",
        summary:
          "Google’s agent-first development platform where autonomous agents plan, execute, and verify tasks across editor, terminal, and browser.",
        url: "https://antigravity.google",
        highlight: "Agent-first platform",
      },
      {
        name: "Grok Build",
        maker: "xAI",
        summary:
          "xAI’s terminal and agentic coding harness supporting plan mode, parallel subagents, MCP servers, skills, and repo rules.",
        url: "https://x.ai/build",
        highlight: "Subagents & MCP native",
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

export const featuredXPosts: Record<"landscape" | "future", FeaturedXPost> = {
  landscape: {
    authorName: "Peter H. Diamandis, MD",
    handle: "@PeterDiamandis",
    initials: "PD",
    date: "September 29, 2026",
    paragraphs: [
      "I'll say it again, the opportunity in AI is NOT to remove all humans from every job, process, or even skill.",
      "The goal is to remove the FRICTION that is keeping us from doing our most meaningful work across an array of areas that we could not do before.",
    ],
    url: "https://x.com/PeterDiamandis/status/2104936898254733764",
    contextLabel: "Removing Friction",
  },
  future: {
    authorName: "roon",
    handle: "@tszzl",
    initials: "R",
    date: "October 24, 2026",
    paragraphs: [
      "there will be within the next few years stunning advances in biology. there will whole new ways to think about what biological study even means. i would be only mildly surprised if there were near term solutions to problems like cancer, neurodegenerative disease, etc",
    ],
    url: "https://x.com/tszzl/status/2113817995281940830",
    contextLabel: "What’s Becoming Possible",
  },
}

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
      {
        label: "Grok",
        url: "https://grok.com",
        description: "xAI’s real-time assistant",
        tag: "Model",
      },
      {
        label: "Perplexity",
        url: "https://www.perplexity.ai",
        description: "Citation-first AI search & Computer",
        tag: "Search",
      },
      {
        label: "Gemini",
        url: "https://gemini.google.com",
        description: "Google’s AI assistant & Workspace integration",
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
    title: "Models, Computer Use, Tools, Bot Platforms & Coding Harnesses",
    subtitle:
      "The AI ecosystem clicks into focus once you separate the models, computer-use workspaces, connectors/skills, always-on bot platforms, and coding harnesses.",
    talkingPoints: [
      "Use the 5 tabs to walk through the stack cleanly without overwhelming the room.",
      "Frontier Models: ChatGPT, Claude, Gemini, Grok, Copilot — all strong; pick based on ecosystem and workflow fit.",
      "Computer Use: focus on Microsoft Copilot Cowork, Claude Cowork, and Perplexity Computer (note that OpenAI and Gemini don’t have a comparable product yet).",
      "Tools, Connectors & Skills: MCP, workspace connectors, and reusable skills turn one-off chats into repeatable business workflows.",
      "Bot & Agent Platforms (Grok Bot, OpenAI Dots, Claude Duet, Meta Muse): emphasize how they differ from traditional chat (always-on, proactive) AND from computer use (persistent messaging-native teammates with their own cloud environment).",
      "Coding Harnesses (GitHub Copilot, Claude Code, OpenAI Codex, Google Antigravity, Grok Build): show how plain English now builds real internal tools and websites—like this very presentation.",
    ],
    links: [
      {
        label: "Microsoft Copilot Cowork",
        url: "https://www.microsoft.com/en/copilot/features/cowork",
        description: "Multi-step M365 task execution",
        tag: "Computer Use",
      },
      {
        label: "Perplexity Computer",
        url: "https://www.perplexity.ai/products/computer",
        description: "Digital worker across web & apps",
        tag: "Computer Use",
      },
      {
        label: "OpenAI Dots",
        url: "https://chatgpt.com/dots",
        description: "Always-on proactive assistant",
        tag: "Bot Platform",
      },
      {
        label: "Meta Muse",
        url: "https://muse.ai",
        description: "Personal & small-business always-on agent",
        tag: "Bot Platform",
      },
      {
        label: "GitHub Copilot",
        url: "https://github.com/features/copilot",
        description: "Agentic coding harness",
        tag: "Coding",
      },
      {
        label: "Google Antigravity",
        url: "https://antigravity.google",
        description: "Agent-first development platform",
        tag: "Coding",
      },
      {
        label: "Grok Build",
        url: "https://x.ai/build",
        description: "xAI’s agentic coding harness",
        tag: "Coding",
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
