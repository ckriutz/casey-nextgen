import { useEffect, useMemo, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Brain,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  ImageIcon,
  Menu,
  Monitor,
  Presentation,
  QrCode,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react"
import { XIcon } from "@/components/icons"
import {
  excitesList,
  featuredXPosts,
  landscapeCategories,
  mindsetStages,
  mythsAndRealities,
  presentationConfig,
  presentationPalette,
  presentationSections,
  smallBusinessUseCases,
  wonderPillars,
  worriesList,
  type FeaturedXPost,
  type LandscapeCategory,
  type LandscapeScreenshot,
  type PresentationLink,
} from "@/data/owners-circle-presentation"
import { cn } from "@/lib/utils"

function PresenterNotesBox({
  points,
  visible,
}: {
  points: string[]
  visible: boolean
}) {
  if (!visible || points.length === 0) return null

  return (
    <aside
      aria-label="Presenter talking points"
      className="mt-8 rounded-2xl border-2 border-[#BF7449]/60 bg-[#401F02] p-5 text-[#FAF6F1] shadow-md sm:p-6"
    >
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#88C9F2] uppercase">
        <Eye className="size-4" />
        <span>Presenter Talking Points</span>
      </div>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#FAF6F1]/95 sm:text-base">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#BF7449]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

function XPostCard({
  post,
  tone = "light",
}: {
  post: FeaturedXPost
  tone?: "light" | "dark"
}) {
  const isDark = tone === "dark"

  return (
    <figure
      className={cn(
        "mt-8 overflow-hidden rounded-3xl border shadow-sm transition-shadow hover:shadow-md",
        isDark
          ? "border-[#88C9F2]/30 bg-white/8 text-[#FAF8F5] backdrop-blur-xs"
          : "border-[#2D77A6]/25 bg-white text-[#401F02]"
      )}
    >
      <div
        className={cn(
          "h-1.5 w-full",
          isDark
            ? "bg-gradient-to-r from-[#88C9F2] via-[#55A603] to-[#BF7449]"
            : "bg-gradient-to-r from-[#2D77A6] via-[#88C9F2] to-[#55A603]"
        )}
      />
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-full text-sm font-extrabold",
                isDark
                  ? "bg-[#2D77A6] text-white"
                  : "bg-[#401F02] text-[#FAF8F5]"
              )}
            >
              {post.initials}
            </span>
            <div>
              <p
                className={cn(
                  "text-base font-bold leading-tight",
                  isDark ? "text-white" : "text-[#401F02]"
                )}
              >
                {post.authorName}
              </p>
              <p
                className={cn(
                  "text-xs font-medium",
                  isDark ? "text-[#88C9F2]" : "text-[#2D77A6]"
                )}
              >
                {post.handle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase",
                isDark
                  ? "bg-[#88C9F2]/20 text-[#88C9F2]"
                  : "bg-[#88C9F2]/25 text-[#2D77A6]"
              )}
            >
              {post.contextLabel}
            </span>
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-lg",
                isDark
                  ? "bg-white/10 text-white"
                  : "bg-[#401F02]/6 text-[#401F02]"
              )}
              aria-hidden="true"
            >
              <XIcon className="size-4" />
            </span>
          </div>
        </div>

        <blockquote className="mt-5 space-y-3 text-lg leading-relaxed font-medium sm:text-xl">
          {post.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={isDark ? "text-white/95" : "text-[#401F02]"}
            >
              {paragraph}
            </p>
          ))}
        </blockquote>

        <figcaption
          className={cn(
            "mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs",
            isDark
              ? "border-white/12 text-[#FAF8F5]/70"
              : "border-[#401F02]/10 text-[#401F02]/60"
          )}
        >
          <span>Posted on X · {post.date}</span>
          <a
            href={post.url}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              "inline-flex items-center gap-1.5 font-semibold transition-colors",
              isDark
                ? "text-[#88C9F2] hover:text-white"
                : "text-[#2D77A6] hover:text-[#401F02]"
            )}
          >
            <span>View original post on X</span>
            <ExternalLink className="size-3.5" />
          </a>
        </figcaption>
      </div>
    </figure>
  )
}

function SectionLinksRow({ links }: { links: PresentationLink[] }) {
  if (links.length === 0) return null

  return (
    <div className="mt-8">
      <div className="text-xs font-semibold tracking-[0.14em] text-[#401F02]/60 uppercase">
        Resources &amp; Links
      </div>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {links.map((link) => (
          <a
            key={link.label + link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 rounded-xl border border-[#2D77A6]/25 bg-white px-3.5 py-2 text-sm font-medium text-[#401F02] shadow-xs transition-all hover:border-[#2D77A6] hover:bg-[#88C9F2]/15"
          >
            {link.tag && (
              <span className="rounded-md bg-[#88C9F2]/30 px-1.5 py-0.5 text-[11px] font-semibold text-[#2D77A6]">
                {link.tag}
              </span>
            )}
            <span>{link.label}</span>
            <ExternalLink className="size-3.5 text-[#2D77A6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </div>
  )
}

const categoryIcons: Record<LandscapeCategory["id"], typeof Cpu> = {
  models: Cpu,
  "computer-use": Monitor,
  tools: Wrench,
  bots: Bot,
  coding: Code2,
}

export function OwnersCirclePresentationPage() {
  const [viewMode, setViewMode] = useState<"scroll" | "slide">("scroll")
  const [activeIndex, setActiveIndex] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [lightboxState, setLightboxState] = useState<{
    items: LandscapeScreenshot[]
    index: number
  } | null>(null)

  // Interactive section states
  const [selectedStage, setSelectedStage] = useState(3)
  const [activeLandscapeTab, setActiveLandscapeTab] =
    useState<LandscapeCategory["id"]>("models")
  const [expandedMyths, setExpandedMyths] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  })

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return "/presentations/ownerscircle"
    return `${window.location.origin}/presentations/ownerscircle`
  }, [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${presentationConfig.title} — ${presentationConfig.speaker.name}`
    return () => {
      document.title = previousTitle
    }
  }, [])

  // Track active section on scroll when in scroll mode
  useEffect(() => {
    if (viewMode !== "scroll") return

    const elements = presentationSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const topId = visible[0]?.target.id
        if (topId) {
          const idx = presentationSections.findIndex((s) => s.id === topId)
          if (idx !== -1) setActiveIndex(idx)
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [viewMode])

  // Keyboard shortcuts: Left/Right in slide mode, P for presenter notes, Escape for QR modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      if (isEditable) return

      if (event.key === "Escape") {
        if (lightboxState) {
          setLightboxState(null)
          return
        }
        if (qrOpen) {
          setQrOpen(false)
          return
        }
      }

      if (lightboxState) {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          setLightboxState((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index + 1) % prev.items.length,
                }
              : null
          )
          return
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          setLightboxState((prev) =>
            prev
              ? {
                  ...prev,
                  index:
                    (prev.index - 1 + prev.items.length) % prev.items.length,
                }
              : null
          )
          return
        }
        return
      }

      if (event.key.toLowerCase() === "p" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        setShowNotes((prev) => !prev)
        return
      }

      if (viewMode === "slide" && !qrOpen) {
        if (event.key === "ArrowRight" || event.key === "PageDown") {
          event.preventDefault()
          setActiveIndex((prev) =>
            Math.min(prev + 1, presentationSections.length - 1)
          )
          window.scrollTo({ top: 0, behavior: "smooth" })
        } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
          event.preventDefault()
          setActiveIndex((prev) => Math.max(prev - 1, 0))
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [viewMode, qrOpen, lightboxState])

  const jumpToSection = (index: number) => {
    setActiveIndex(index)
    setMobileMenuOpen(false)
    if (viewMode === "scroll") {
      const id = presentationSections[index]?.id
      const el = id ? document.getElementById(id) : null
      el?.scrollIntoView({ behavior: "smooth", block: "start" })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const toggleMyth = (index: number) => {
    setExpandedMyths((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  const activeLandscape =
    landscapeCategories.find((c) => c.id === activeLandscapeTab) ??
    landscapeCategories[0]

  const isVisible = (sectionIndex: number) =>
    viewMode === "scroll" || activeIndex === sectionIndex

  const activeStageObj =
    mindsetStages.find((s) => s.stage === selectedStage) ?? mindsetStages[2]

  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-[#401F02] selection:bg-[#88C9F2]/50 selection:text-[#401F02]"
      style={
        {
          "--pres-ocean": presentationPalette.ocean,
          "--pres-sky": presentationPalette.sky,
          "--pres-leaf": presentationPalette.leaf,
          "--pres-espresso": presentationPalette.espresso,
          "--pres-copper": presentationPalette.copper,
        } as React.CSSProperties
      }
    >
      {/* Top sticky presentation bar — internal navigation only */}
      <header className="sticky top-0 z-40 border-b border-[#401F02]/10 bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => jumpToSection(0)}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#2D77A6] text-white shadow-xs">
              <Sparkles className="size-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-[#401F02]">
                {presentationConfig.title}
              </span>
              <span className="hidden text-[11px] font-medium text-[#2D77A6] sm:block">
                {presentationConfig.themePhrase}
              </span>
            </div>
          </button>

          {/* Desktop section nav */}
          <nav
            aria-label="Presentation sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {presentationSections.map((section, idx) => (
              <button
                key={section.id}
                type="button"
                onClick={() => jumpToSection(idx)}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors",
                  activeIndex === idx
                    ? "bg-[#2D77A6] text-white shadow-xs"
                    : "text-[#401F02]/70 hover:bg-[#88C9F2]/25 hover:text-[#401F02]"
                )}
              >
                {section.navLabel}
              </button>
            ))}
          </nav>

          {/* Controls: Slide/Scroll, Presenter Notes, QR Code */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                setViewMode((m) => (m === "scroll" ? "slide" : "scroll"))
              }
              title={
                viewMode === "scroll"
                  ? "Switch to Focus / Slide mode"
                  : "Switch to Scrollable page mode"
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors",
                viewMode === "slide"
                  ? "border-[#2D77A6] bg-[#2D77A6] text-white"
                  : "border-[#401F02]/15 bg-white text-[#401F02] hover:border-[#2D77A6]/50 hover:bg-[#88C9F2]/15"
              )}
            >
              {viewMode === "slide" ? (
                <>
                  <ScrollText className="size-3.5" />
                  <span className="hidden sm:inline">Scroll</span>
                </>
              ) : (
                <>
                  <Presentation className="size-3.5" />
                  <span className="hidden sm:inline">Slides</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((n) => !n)}
              title="Toggle Presenter Notes (shortcut: P)"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors",
                showNotes
                  ? "border-[#BF7449] bg-[#401F02] text-[#FAF6F1]"
                  : "border-[#401F02]/15 bg-white text-[#401F02] hover:border-[#BF7449] hover:bg-[#BF7449]/10"
              )}
            >
              {showNotes ? (
                <Eye className="size-3.5 text-[#88C9F2]" />
              ) : (
                <EyeOff className="size-3.5 text-[#401F02]/60" />
              )}
              <span className="hidden md:inline">Notes</span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#55A603] px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#498f02]"
            >
              <QrCode className="size-3.5" />
              <span className="hidden sm:inline">QR Code</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle section menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-lg border border-[#401F02]/15 bg-white p-1.5 text-[#401F02] lg:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile section menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#401F02]/10 bg-[#FAF8F5] px-4 py-3 lg:hidden">
            <nav
              aria-label="Mobile presentation sections"
              className="mx-auto grid max-w-6xl grid-cols-2 gap-1.5 sm:grid-cols-3"
            >
              {presentationSections.map((section, idx) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => jumpToSection(idx)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors",
                    activeIndex === idx
                      ? "bg-[#2D77A6] text-white"
                      : "bg-white text-[#401F02]/80 hover:bg-[#88C9F2]/20"
                  )}
                >
                  {section.navLabel}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className={cn("mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", viewMode === "slide" ? "py-10 pb-28" : "py-10 sm:py-14")}>
        {/* SECTION 0: OVERVIEW / HERO */}
        {isVisible(0) && (
          <section
            id="overview"
            className="scroll-mt-24 pb-16 sm:pb-24"
          >
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2D77A6]/25 bg-[#88C9F2]/25 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#2D77A6] uppercase">
                <Brain className="size-3.5" />
                <span>Theme: {presentationConfig.themePhrase}</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#401F02] sm:text-6xl">
                {presentationConfig.title}
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#401F02]/75 sm:text-xl">
                {presentationConfig.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpToSection(1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2D77A6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#24638c]"
                >
                  <span>Start with the Mindset Shift</span>
                  <ArrowRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#401F02]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#401F02] shadow-xs transition-colors hover:border-[#55A603] hover:bg-[#55A603]/10"
                >
                  <QrCode className="size-4 text-[#55A603]" />
                  <span>Show QR Code</span>
                </button>
              </div>
            </div>

            {/* Centered Opening Image Placeholder */}
            <div className="mx-auto mt-10 max-w-4xl">
              {presentationConfig.heroImage.src ? (
                <div className="overflow-hidden rounded-3xl border border-[#401F02]/15 bg-white shadow-lg">
                  <img
                    src={presentationConfig.heroImage.src}
                    alt={presentationConfig.heroImage.alt}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-[#2D77A6]/45 bg-gradient-to-br from-[#88C9F2]/25 via-white to-[#BF7449]/15 p-6 text-center shadow-sm">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-[#2D77A6]/12 text-[#2D77A6]">
                    <ImageIcon className="size-8" />
                  </div>
                  <p className="mt-4 text-lg font-bold text-[#401F02]">
                    {presentationConfig.heroImage.placeholderTitle}
                  </p>
                  <p className="mt-1.5 max-w-md text-sm text-[#401F02]/70">
                    Reserved center visual for the start of the presentation.
                  </p>
                  <p className="mt-3 rounded-lg bg-white/80 px-3 py-1.5 font-mono text-xs text-[#2D77A6] ring-1 ring-[#2D77A6]/20">
                    {presentationConfig.heroImage.placeholderHint}
                  </p>
                </div>
              )}
            </div>

            {/* Agenda Quick-Jump Strip */}
            <div className="mt-12">
              <div className="text-center text-xs font-bold tracking-[0.16em] text-[#401F02]/55 uppercase">
                Today’s Agenda — Jump to Any Section
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {presentationSections.slice(1).map((section, idx) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => jumpToSection(idx + 1)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#401F02]/10 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2D77A6]/50 hover:shadow-md"
                  >
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#2D77A6] uppercase">
                        {section.eyebrow}
                      </span>
                      <h2 className="mt-1 text-base font-bold text-[#401F02] group-hover:text-[#2D77A6]">
                        {section.title}
                      </h2>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#55A603]">
                      Open section
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <SectionLinksRow links={presentationSections[0].links} />
            <PresenterNotesBox
              points={presentationSections[0].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 1: MINDSET SHIFT */}
        {isVisible(1) && (
          <section
            id="mindset"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#2D77A6] uppercase">
                {presentationSections[1].eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#401F02] sm:text-4xl">
                {presentationSections[1].title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#401F02]/75 sm:text-lg">
                {presentationSections[1].subtitle}
              </p>
            </div>

            {/* Interactive 3-Stage Progression */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {mindsetStages.map((stage) => {
                const isSelected = selectedStage === stage.stage
                const accent =
                  stage.stage === 1
                    ? {
                        ring: "border-[#BF7449]",
                        badge: "bg-[#BF7449]/15 text-[#401F02]",
                        num: "bg-[#BF7449] text-white",
                      }
                    : stage.stage === 2
                      ? {
                          ring: "border-[#2D77A6]",
                          badge: "bg-[#88C9F2]/30 text-[#2D77A6]",
                          num: "bg-[#2D77A6] text-white",
                        }
                      : {
                          ring: "border-[#55A603]",
                          badge: "bg-[#55A603]/15 text-[#55A603]",
                          num: "bg-[#55A603] text-white",
                        }

                return (
                  <button
                    key={stage.stage}
                    type="button"
                    onClick={() => setSelectedStage(stage.stage)}
                    className={cn(
                      "flex flex-col rounded-2xl border-2 bg-white p-5 text-left transition-all",
                      isSelected
                        ? `${accent.ring} shadow-md`
                        : "border-[#401F02]/10 opacity-85 hover:opacity-100"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex size-7 items-center justify-center rounded-full text-xs font-bold",
                          accent.num
                        )}
                      >
                        {stage.stage}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          accent.badge
                        )}
                      >
                        {stage.level}
                      </span>
                    </div>
                    <p className="mt-4 text-xl font-extrabold tracking-tight text-[#401F02]">
                      {stage.prompt}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#401F02]/70">
                      {stage.mindset}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Expanded Spotlight Card for the Selected Stage */}
            <div
              className={cn(
                "mt-6 rounded-3xl border-2 p-6 shadow-sm transition-colors sm:p-8",
                activeStageObj.stage === 3
                  ? "border-[#55A603]/50 bg-[#55A603]/8"
                  : activeStageObj.stage === 2
                    ? "border-[#2D77A6]/40 bg-[#88C9F2]/15"
                    : "border-[#BF7449]/45 bg-[#BF7449]/10"
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold tracking-[0.15em] text-[#401F02]/70 uppercase">
                  {activeStageObj.label}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#401F02] shadow-2xs">
                  {activeStageObj.cognitiveLoad}
                </span>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#401F02] sm:text-3xl">
                {activeStageObj.prompt}
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#401F02]/85 sm:text-lg">
                {activeStageObj.whatHappens}
              </p>
            </div>

            <SectionLinksRow links={presentationSections[1].links} />
            <PresenterNotesBox
              points={presentationSections[1].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 2: THE AI LANDSCAPE */}
        {isVisible(2) && (
          <section
            id="landscape"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#2D77A6] uppercase">
                {presentationSections[2].eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#401F02] sm:text-4xl">
                {presentationSections[2].title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#401F02]/75 sm:text-lg">
                {presentationSections[2].subtitle}
              </p>
            </div>

            {/* 4-Layer Interactive Tabs */}
            <div
              role="tablist"
              aria-label="AI Landscape Layers"
              className="mt-8 flex flex-wrap gap-2"
            >
              {landscapeCategories.map((cat) => {
                const Icon = categoryIcons[cat.id]
                const active = cat.id === activeLandscape.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLandscapeTab(cat.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all",
                      active
                        ? "border-[#2D77A6] bg-[#2D77A6] text-white shadow-sm"
                        : "border-[#401F02]/15 bg-white text-[#401F02]/80 hover:border-[#2D77A6]/50 hover:bg-[#88C9F2]/15"
                    )}
                  >
                    <Icon className="size-4" />
                    <span>{cat.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Active Layer Detail */}
            <div className="mt-6 rounded-3xl border border-[#2D77A6]/20 bg-white p-6 shadow-sm sm:p-8">
              <div className="max-w-3xl">
                <span className="inline-block rounded-full bg-[#88C9F2]/30 px-3 py-1 text-xs font-bold text-[#2D77A6]">
                  {activeLandscape.tagline}
                </span>
                <p className="mt-3 text-base leading-relaxed text-[#401F02]/80">
                  {activeLandscape.description}
                </p>
              </div>

              {activeLandscape.comparisonCallout && (
                <div className="mt-6 rounded-2xl border border-[#2D77A6]/25 bg-[#88C9F2]/12 p-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#2D77A6] uppercase">
                    {activeLandscape.comparisonCallout.title}
                  </p>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {activeLandscape.comparisonCallout.points.map((point) => (
                      <div
                        key={point.label}
                        className="rounded-xl bg-white/90 p-4 ring-1 ring-[#401F02]/8"
                      >
                        <p className="text-sm font-bold text-[#401F02]">
                          {point.label}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#401F02]/80">
                          {point.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeLandscape.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex flex-col justify-between rounded-2xl border border-[#401F02]/12 bg-[#FAF8F5] p-5 transition-all hover:-translate-y-0.5 hover:border-[#2D77A6] hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[#401F02] group-hover:text-[#2D77A6]">
                            {item.name}
                          </h3>
                          <p className="text-xs font-medium text-[#BF7449]">
                            {item.maker}
                          </p>
                        </div>
                        <ExternalLink className="size-4 shrink-0 text-[#2D77A6]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2D77A6]" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#401F02]/75">
                        {item.summary}
                      </p>
                    </div>
                    {item.highlight && (
                      <div className="mt-4">
                        <span className="inline-block rounded-md bg-[#55A603]/12 px-2 py-0.5 text-[11px] font-semibold text-[#55A603]">
                          {item.highlight}
                        </span>
                      </div>
                    )}
                  </a>
                ))}
              </div>

              {activeLandscape.exampleScreenshots && (
                <div className="mt-8 border-t border-[#401F02]/10 pt-8">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#2D77A6] uppercase">
                        {activeLandscape.exampleScreenshots.title}
                      </p>
                      <p className="mt-1 text-sm text-[#401F02]/75">
                        {activeLandscape.exampleScreenshots.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {activeLandscape.exampleScreenshots.items.map(
                      (shot, shotIndex) => (
                        <button
                          key={shot.name}
                          type="button"
                          onClick={() =>
                            setLightboxState({
                              items:
                                activeLandscape.exampleScreenshots?.items ?? [],
                              index: shotIndex,
                            })
                          }
                          className="group flex flex-col overflow-hidden rounded-2xl border border-[#401F02]/12 bg-[#FAF8F5] text-left transition-all hover:-translate-y-0.5 hover:border-[#2D77A6] hover:bg-white hover:shadow-md"
                        >
                          <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#401F02]/10 bg-white p-3">
                            <img
                              src={shot.imageUrl}
                              alt={`${shot.name} connector example`}
                              loading="lazy"
                              className="max-h-full max-w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                            />
                            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-[#401F02]/80 px-2 py-1 text-[11px] font-semibold text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                              <ZoomIn className="size-3" />
                              <span>Enlarge</span>
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-sm font-bold text-[#401F02] group-hover:text-[#2D77A6]">
                                  {shot.name}
                                </h4>
                                <span className="rounded-full bg-[#88C9F2]/30 px-2 py-0.5 text-[10px] font-bold text-[#2D77A6]">
                                  {shot.category}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#401F02]/75">
                                {shot.caption}
                              </p>
                            </div>
                          </div>
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            <XPostCard post={featuredXPosts.landscape} tone="light" />

            <SectionLinksRow links={presentationSections[2].links} />
            <PresenterNotesBox
              points={presentationSections[2].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 3: SMALL BUSINESS USE CASES */}
        {isVisible(3) && (
          <section
            id="small-business"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#55A603] uppercase">
                {presentationSections[3].eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#401F02] sm:text-4xl">
                {presentationSections[3].title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#401F02]/75 sm:text-lg">
                {presentationSections[3].subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {smallBusinessUseCases.map((useCase) => (
                <article
                  key={useCase.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#401F02]/12 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#88C9F2]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#2D77A6]">
                        {useCase.category}
                      </span>
                      {useCase.demoStatus === "ready-for-demo" && (
                        <span className="rounded-full bg-[#55A603]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#55A603]">
                          Live Demo Slot
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#401F02]">
                      {useCase.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div className="rounded-xl bg-[#BF7449]/10 p-3">
                        <span className="block text-[11px] font-bold tracking-wide text-[#BF7449] uppercase">
                          Before
                        </span>
                        <p className="mt-1 leading-relaxed text-[#401F02]/80">
                          {useCase.before}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#55A603]/10 p-3">
                        <span className="block text-[11px] font-bold tracking-wide text-[#55A603] uppercase">
                          Offloaded with AI
                        </span>
                        <p className="mt-1 leading-relaxed text-[#401F02]/90">
                          {useCase.after}
                        </p>
                      </div>
                    </div>
                  </div>

                  {useCase.demoPlaceholderNote && (
                    <p className="mt-4 border-t border-dashed border-[#401F02]/15 pt-3 text-xs font-medium text-[#2D77A6]">
                      {useCase.demoPlaceholderNote}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <SectionLinksRow links={presentationSections[3].links} />
            <PresenterNotesBox
              points={presentationSections[3].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 4: EXCITES, WORRIES & RUMORS */}
        {isVisible(4) && (
          <section
            id="reality-check"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#BF7449] uppercase">
                {presentationSections[4].eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#401F02] sm:text-4xl">
                {presentationSections[4].title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#401F02]/75 sm:text-lg">
                {presentationSections[4].subtitle}
              </p>
            </div>

            {/* Excites vs Worries */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border-2 border-[#55A603]/30 bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#55A603] text-white">
                    <Sparkles className="size-5" />
                  </span>
                  <h3 className="text-xl font-extrabold text-[#401F02]">
                    What Excites Me
                  </h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {excitesList.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-2xl bg-[#55A603]/8 p-4"
                    >
                      <p className="font-bold text-[#401F02]">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#401F02]/75">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#BF7449]/40 bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#BF7449] text-white">
                    <AlertTriangle className="size-5" />
                  </span>
                  <h3 className="text-xl font-extrabold text-[#401F02]">
                    What Worries Me
                  </h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {worriesList.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-2xl bg-[#BF7449]/10 p-4"
                    >
                      <p className="font-bold text-[#401F02]">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#401F02]/75">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Demystifying Rumors */}
            <div className="mt-10">
              <h3 className="text-xl font-extrabold text-[#401F02]">
                Demystifying the Rumors
              </h3>
              <p className="mt-1 text-sm text-[#401F02]/70">
                Click any headline to collapse or reveal the reality check during discussion.
              </p>

              <div className="mt-4 space-y-3">
                {mythsAndRealities.map((item, idx) => {
                  const isOpen = !!expandedMyths[idx]
                  return (
                    <div
                      key={item.myth}
                      className="overflow-hidden rounded-2xl border border-[#401F02]/12 bg-white shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => toggleMyth(idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#88C9F2]/10"
                      >
                        <div className="flex items-center gap-3">
                          <span className="rounded-md bg-[#BF7449]/20 px-2 py-0.5 text-xs font-bold text-[#401F02]">
                            Rumor
                          </span>
                          <span className="text-base font-bold text-[#401F02]">
                            {item.myth}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="size-5 shrink-0 text-[#2D77A6]" />
                        ) : (
                          <ChevronDown className="size-5 shrink-0 text-[#2D77A6]" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#401F02]/10 bg-[#FAF8F5] px-5 py-4">
                          <p className="text-sm leading-relaxed text-[#401F02]/85 sm:text-base">
                            <span className="font-bold text-[#2D77A6]">
                              Reality:{" "}
                            </span>
                            {item.reality}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#55A603]">
                            Takeaway: {item.takeaway}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <SectionLinksRow links={presentationSections[4].links} />
            <PresenterNotesBox
              points={presentationSections[4].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 5: POSITIVE WONDER */}
        {isVisible(5) && (
          <section
            id="future"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="overflow-hidden rounded-3xl bg-[#401F02] p-7 text-[#FAF8F5] shadow-lg sm:p-10">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#88C9F2]/20 px-3.5 py-1 text-xs font-bold tracking-[0.15em] text-[#88C9F2] uppercase">
                  <Compass className="size-3.5" />
                  <span>{presentationSections[5].eyebrow}</span>
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {presentationSections[5].title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#FAF8F5]/80 sm:text-lg">
                  {presentationSections[5].subtitle}
                </p>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {wonderPillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-xs"
                  >
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#2D77A6] text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF8F5]/80">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <XPostCard post={featuredXPosts.future} tone="dark" />

              <div className="mt-8 rounded-2xl border border-[#55A603]/50 bg-[#55A603]/18 p-5 sm:p-6">
                <p className="text-xs font-bold tracking-[0.15em] text-[#88C9F2] uppercase">
                  One Thing to Try Monday Morning
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-white sm:text-lg">
                  Pick one recurring task where you normally ask{" "}
                  <span className="font-bold text-[#88C9F2]">“Is X done?”</span>{" "}
                  or{" "}
                  <span className="font-bold text-[#88C9F2]">
                    “How do I do X?”
                  </span>{" "}
                  — and ask yourself what it would look like to offload the
                  entire cognitive loop instead.
                </p>
              </div>
            </div>

            <SectionLinksRow links={presentationSections[5].links} />
            <PresenterNotesBox
              points={presentationSections[5].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}

        {/* SECTION 6: ABOUT CASEY & DISCLAIMER */}
        {isVisible(6) && (
          <section
            id="about"
            className="scroll-mt-24 border-t border-[#401F02]/10 py-16 sm:py-20"
          >
            <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              {/* Biography */}
              <div className="rounded-3xl border border-[#401F02]/12 bg-white p-6 shadow-xs sm:p-8">
                <p className="text-xs font-bold tracking-[0.16em] text-[#2D77A6] uppercase">
                  Professional Biography
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#401F02] sm:text-3xl">
                  {presentationConfig.speaker.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#BF7449]">
                  {presentationConfig.speaker.role}
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#401F02]/85">
                  {presentationConfig.speaker.bio}
                </p>
              </div>

              {/* Independent Views Disclaimer */}
              <div className="flex flex-col justify-between rounded-3xl border-2 border-[#BF7449]/45 bg-[#BF7449]/10 p-6 sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#401F02] uppercase">
                    <ShieldAlert className="size-4 text-[#BF7449]" />
                    <span>{presentationConfig.disclaimer.title}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#401F02]/85 sm:text-base">
                    {presentationConfig.disclaimer.text}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2D77A6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#24638c]"
                  >
                    <QrCode className="size-3.5" />
                    <span>Share This Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToSection(0)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#401F02]/20 bg-white px-4 py-2 text-xs font-semibold text-[#401F02] transition-colors hover:bg-[#88C9F2]/15"
                  >
                    <span>Back to Top</span>
                  </button>
                </div>
              </div>
            </div>

            <SectionLinksRow links={presentationSections[6].links} />
            <PresenterNotesBox
              points={presentationSections[6].talkingPoints}
              visible={showNotes}
            />
          </section>
        )}
      </main>

      {/* Slide / Focus Mode Bottom Bar */}
      {viewMode === "slide" && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#401F02]/15 bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => jumpToSection(Math.max(activeIndex - 1, 0))}
              className="inline-flex items-center gap-2 rounded-xl border border-[#401F02]/20 bg-white px-4 py-2 text-sm font-semibold text-[#401F02] transition-colors hover:border-[#2D77A6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
              <span>Previous</span>
            </button>

            <div className="text-center">
              <p className="text-xs font-bold text-[#2D77A6]">
                Section {activeIndex + 1} of {presentationSections.length}
              </p>
              <p className="hidden text-xs text-[#401F02]/65 sm:block">
                {presentationSections[activeIndex]?.navLabel} · Use ← / → keys · Press P for notes
              </p>
            </div>

            <button
              type="button"
              disabled={activeIndex === presentationSections.length - 1}
              onClick={() =>
                jumpToSection(
                  Math.min(activeIndex + 1, presentationSections.length - 1)
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#2D77A6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#24638c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      )}

      {/* Standalone Footer — no navigation outside this presentation page */}
      {viewMode === "scroll" && (
        <footer className="border-t border-[#401F02]/10 bg-white/70 px-4 py-8 text-center text-xs text-[#401F02]/65 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-2">
            <p className="font-semibold text-[#401F02]">
              {presentationConfig.title} · {presentationConfig.speaker.name}
            </p>
            <p>
              Independent presentation — views expressed are my own and do not
              represent official or unofficial Microsoft content.
            </p>
          </div>
        </footer>
      )}

      {/* QR Code Modal */}
      {qrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#401F02]/70 p-4 backdrop-blur-xs"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border-2 border-[#2D77A6]/30 bg-white p-6 text-center shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close QR code modal"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-[#401F02]/60 hover:bg-[#88C9F2]/20 hover:text-[#401F02]"
            >
              <X className="size-5" />
            </button>

            <span className="inline-block rounded-full bg-[#55A603]/15 px-3 py-1 text-xs font-bold text-[#55A603]">
              Scan to Follow Along
            </span>
            <h2
              id="qr-modal-title"
              className="mt-2 text-2xl font-extrabold text-[#401F02]"
            >
              {presentationConfig.title}
            </h2>

            <div className="mx-auto mt-6 inline-flex rounded-2xl border-2 border-[#401F02]/10 bg-white p-5 shadow-inner">
              <QRCodeSVG
                value={shareUrl}
                size={240}
                bgColor="#FFFFFF"
                fgColor="#401F02"
                level="M"
              />
            </div>

            <div className="mt-5 rounded-xl bg-[#FAF8F5] px-3 py-2 font-mono text-xs break-all text-[#2D77A6] ring-1 ring-[#2D77A6]/20">
              {shareUrl}
            </div>

            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={copyShareUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2D77A6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#24638c]"
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    <span>Copied URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                className="rounded-xl border border-[#401F02]/20 px-4 py-2 text-sm font-semibold text-[#401F02] hover:bg-[#FAF8F5]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Screenshot Lightbox Modal */}
      {lightboxState && lightboxState.items[lightboxState.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.items[lightboxState.index].name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#401F02]/85 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border-2 border-[#88C9F2]/35 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#401F02]/10 px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#88C9F2]/30 px-2.5 py-0.5 text-xs font-bold text-[#2D77A6]">
                  {lightboxState.items[lightboxState.index].category}
                </span>
                <h3 className="text-base font-extrabold text-[#401F02] sm:text-lg">
                  {lightboxState.items[lightboxState.index].name}
                </h3>
                <span className="text-xs font-medium text-[#401F02]/55">
                  ({lightboxState.index + 1} / {lightboxState.items.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close screenshot preview"
                className="rounded-lg p-1.5 text-[#401F02]/65 hover:bg-[#88C9F2]/20 hover:text-[#401F02]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#FAF8F5] p-4 sm:p-6">
              <img
                src={lightboxState.items[lightboxState.index].imageUrl}
                alt={`${lightboxState.items[lightboxState.index].name} connector screenshot`}
                className="max-h-[68vh] w-auto rounded-xl border border-[#401F02]/10 bg-white shadow-md"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#401F02]/10 bg-white px-5 py-3.5 sm:px-6">
              <p className="text-sm text-[#401F02]/80">
                {lightboxState.items[lightboxState.index].caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.items.length) %
                              prev.items.length,
                          }
                        : null
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#401F02]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#401F02] hover:border-[#2D77A6]"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index + 1) % prev.items.length,
                          }
                        : null
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D77A6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#24638c]"
                >
                  <span>Next</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
