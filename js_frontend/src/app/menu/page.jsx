"use client"

import { useState } from "react"
import Link from "next/link"
import { useLang, LangToggle } from "../i18n"
import { pageShell, cornerTopLeft, cornerTopRight, cornerBottomRight, pageTitle, titleGap, sectionHeading, divider, sectionGap } from "../chrome"

// Labels live in i18n.jsx under mode.<id>, hints.<id> and input.<id>.
const presetModes = [{ id: "easy" }, { id: "normal" }, { id: "hard" }]

const difficultyChoices = [{ id: "easy" }, { id: "medium" }]

const inputMethodChoices = [{ id: "type" }, { id: "select" }]

const mapChoices = ["off", "on", "names"]

export default function MenuPage() {
  const { t } = useLang()
  const [selectedMode, setSelectedMode] = useState("normal")
  const [customSettings, setCustomSettings] = useState({
    lives: 3,
    difficulty: "medium",
    inputMethod: "type",
  })

  // A display option: choosing it keeps the selected mode.
  const [map, setMap] = useState("off")

  const getGameSettings = () => {
    if (selectedMode === "custom") {
      return { ...customSettings }
    }

    const presets = {
      easy: { lives: 5, difficulty: "easy", inputMethod: "select" },
      normal: { lives: 3, difficulty: "easy", inputMethod: "type" },
      hard: { lives: 3, difficulty: "hard", inputMethod: "type" },
    }

    return presets[selectedMode]
  }

  const settings = getGameSettings()
  const gameUrl = `/game?lives=${settings.lives}&difficulty=${settings.difficulty}&inputMethod=${settings.inputMethod}&map=${map}`
  const isCustom = selectedMode === "custom"

  const setCustom = (patch) => {
    setSelectedMode("custom")
    setCustomSettings((prev) => ({ ...prev, ...patch }))
  }

  const modeClass = (isSelected) =>
    `origin-left whitespace-nowrap uppercase leading-none tracking-[0.14em] text-white transition-all duration-200 hover:text-zinc-100 ${
      isSelected ? "text-4xl md:text-5xl font-normal" : "text-3xl md:text-4xl font-normal hover:scale-105"
    }`

  const optionClass = (isSelected) =>
    `text-2xl md:text-4xl origin-left whitespace-nowrap uppercase tracking-[0.08em] transition-all duration-200 hover:scale-110 hover:text-zinc-200 ${
      isSelected ? "text-white underline decoration-2 underline-offset-8" : "text-zinc-500"
    }`

  return (
    <main className="relative isolate min-h-dvh overflow-x-hidden bg-background md:h-dvh md:overflow-hidden">
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[#070b16]/65" />
      <div className={`${pageShell} min-h-dvh md:h-full md:min-h-0`}>
        <h1 className={pageTitle}>{t("menu.title")}</h1>
        <a href="https://astroolymp.com/" className={cornerTopLeft}>
          {/* The arrow glyph sits at x-height; lift it to the middle of the capitals. */}
          <span className="relative -top-[0.1em]">←</span> StellarTask
        </a>
        <Link href="/rules?returnTo=/menu" className={cornerTopRight}>
          {t("rules")}
        </Link>

        <div className={`grid flex-1 content-start ${titleGap} ${sectionGap} md:content-normal md:grid-cols-[0.92fr_1.08fr]`}>
          <section>
            <h2 className={sectionHeading}>{t("menu.mode")}</h2>
            <div className={divider} />

            <div className="flex flex-col gap-5 md:gap-10">
              {presetModes.map((mode) => {
                const isSelected = selectedMode === mode.id

                return (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className="flex flex-col items-start gap-2 text-left"
                  >
                    <span className={modeClass(isSelected)}>{t(`mode.${mode.id}`)}</span>
                    <span className="ml-6 text-xl leading-tight tracking-[0.08em] text-zinc-500 md:whitespace-nowrap md:text-3xl md:leading-none">
                      {t(`mode.${mode.id}.desc`)}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section>
            <h2 className={sectionHeading}>{t("menu.custom")}</h2>
            <div className={divider} />

            <div className="flex flex-col gap-5 md:gap-10">
              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.lives")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-10 md:pl-0">
                  {[1, 3, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCustom({ lives: num })}
                      className={`${optionClass(isCustom && customSettings.lives === num)}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.input")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-12 md:pl-0">
                  {inputMethodChoices.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setCustom({ inputMethod: method.id })}
                      className={`${optionClass(isCustom && customSettings.inputMethod === method.id)}`}
                    >
                      {t(`input.${method.id}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.hints")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-10 md:pl-0">
                  {difficultyChoices.map((diff) => (
                    <button
                      key={diff.id}
                      onClick={() => setCustom({ difficulty: diff.id })}
                      className={`${optionClass(isCustom && customSettings.difficulty === diff.id)}`}
                    >
                      {t(`hints.${diff.id}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.map")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-10 md:pl-0">
                  {mapChoices.map((choice) => (
                    <button key={choice} onClick={() => setMap(choice)} className={optionClass(map === choice)}>
                      {t(`map.${choice}`)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <Link href={gameUrl} className={`${cornerBottomRight} fixed`}>
          {t("menu.start")}
        </Link>
      </div>
      <LangToggle />
    </main>
  )
}
