import { useLang } from "./i18n"

// Shared layout classes: every page uses the same gutter, corners and rhythm.
// The content gutter (px-5 / md:px-16) equals the corner offset (left/right-5 / md:-16) so text lines up with the chrome.
// Bottom padding clears the fixed bottom row (action on the right, language toggle on the left).
export const pageShell = "mx-auto flex w-full flex-col px-5 pt-5 pb-28 md:px-16 md:pt-12 md:pb-32"

const corner = "z-50 uppercase tracking-[0.18em] transition-all duration-200 hover:scale-105 hover:text-white"

export const cornerTopLeft = `${corner} fixed top-5 left-5 md:top-12 md:left-16 origin-left whitespace-nowrap text-2xl md:text-4xl text-zinc-300`
export const cornerTopRight = `${corner} fixed top-5 right-5 md:top-12 md:right-16 origin-right text-right text-2xl md:text-5xl text-zinc-300`
// Pages add the position: fixed (menu, game) or absolute (result, so it scrolls with the map).
export const cornerBottomRight = `${corner} bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 md:bottom-12 md:right-16 origin-right whitespace-nowrap text-right text-3xl md:text-6xl text-foreground`

// mt-10 on phones clears the fixed top corners.
export const pageTitle = "pointer-events-none mt-10 md:mt-0 text-center whitespace-nowrap text-4xl md:text-7xl font-bold uppercase tracking-[0.22em] text-foreground md:transform-none"

// Vertical rhythm: title → content, heading → divider, divider → body, section → section.
export const titleGap = "mt-8 md:mt-14"
export const sectionHeading = "mb-3 md:mb-5 text-3xl md:text-5xl md:whitespace-nowrap font-bold uppercase tracking-[0.1em] text-foreground"
export const divider = "mb-4 md:mb-8 h-px w-full bg-foreground/20"
export const sectionGap = "gap-10 md:gap-12"

export function Loading() {
  const { t } = useLang()
  return (
    <main className="min-h-dvh bg-background flex items-center justify-center">
      <p className="text-2xl md:text-4xl tracking-[0.08em] text-zinc-400">{t("loading")}</p>
    </main>
  )
}
