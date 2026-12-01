"use client"

import { useState } from "react"
import Link from "next/link"
import { useLang } from "../i18n"

// Labels live in i18n.jsx under mode.<id>, hints.<id> and input.<id>.
const presetModes = [{ id: "easy" }, { id: "normal" }, { id: "hard" }]

const difficultyChoices = [{ id: "easy" }, { id: "medium" }]

const inputMethodChoices = [{ id: "type" }, { id: "select" }]

const actionButtonClass =
<<<<<<< HEAD
  "pointer-events-auto fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 origin-right whitespace-nowrap text-right text-3xl md:bottom-12 md:right-16 uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"

const rulesButtonClass =
  "fixed top-5 right-5 z-50 origin-right text-right text-2xl md:top-12 md:right-16 uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"
=======
  "pointer-events-auto z-50 mt-8 self-end md:fixed md:bottom-12 md:right-16 md:mt-0 md:self-auto origin-right whitespace-nowrap text-right text-3xl uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"

const homeButtonClass =
  "absolute top-4 left-4 md:fixed md:top-12 md:left-16 z-50 origin-left whitespace-nowrap text-2xl md:text-4xl uppercase tracking-[0.12em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105"

const rulesButtonClass =
  "absolute top-4 right-4 md:fixed md:top-12 md:right-16 z-50 origin-right text-right text-2xl uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"
>>>>>>> origin/light

export default function MenuPage() {
  const { t } = useLang()
  const [selectedMode, setSelectedMode] = useState("normal")
  const [customSettings, setCustomSettings] = useState({
    lives: 3,
    difficulty: "medium",
    inputMethod: "type",
  })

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
  const gameUrl = `/game?lives=${settings.lives}&difficulty=${settings.difficulty}&inputMethod=${settings.inputMethod}`
  const isCustom = selectedMode === "custom"

  const setCustom = (patch) => {
    setSelectedMode("custom")
    setCustomSettings((prev) => ({ ...prev, ...patch }))
  }

  const modeClass = (isSelected) =>
    `origin-left whitespace-nowrap uppercase leading-none tracking-[0.14em] text-white transition-all duration-200 hover:text-zinc-100 ${
<<<<<<< HEAD
      isSelected ? "text-4xl md:text-5xl font-normal" : "text-3xl md:text-4xl font-normal hover:scale-105"
=======
      isSelected ? "text-3xl font-normal md:text-5xl" : "text-2xl font-normal hover:scale-105 md:text-4xl"
>>>>>>> origin/light
    }`

  const optionClass = (isSelected) =>
    `text-2xl md:text-4xl origin-left whitespace-nowrap uppercase tracking-[0.08em] transition-all duration-200 hover:scale-110 hover:text-zinc-200 ${
      isSelected ? "text-white underline decoration-2 underline-offset-8" : "text-zinc-500"
    }`

  return (
<<<<<<< HEAD
    <main className="relative isolate min-h-dvh overflow-x-hidden bg-background md:h-dvh md:overflow-hidden">
=======
    <main className="relative isolate min-h-screen bg-background md:h-screen md:overflow-y-auto">
>>>>>>> origin/light
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[#070b16]/65" />
<<<<<<< HEAD
      <div className="mx-auto flex min-h-dvh w-full flex-col px-5 py-5 pb-24 md:h-full md:min-h-0 md:px-18 md:py-12">
        <div className="pointer-events-none mt-10 text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:mt-0 md:text-7xl">
          {t("menu.title")}
=======
      <div className="mx-auto flex min-h-screen w-full flex-col px-4 pt-16 pb-6 md:h-full md:min-h-0 md:px-18 md:py-12">
        <div className="pointer-events-none text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:text-7xl">
          Созвездия
>>>>>>> origin/light
        </div>
        <a href="https://astroolymp.com/" className={homeButtonClass}>
          ← StellarTask
        </a>
        <Link href="/rules?returnTo=/menu" className={rulesButtonClass}>
          {t("rules")}
        </Link>

<<<<<<< HEAD
        <div className="mt-8 grid flex-1 gap-14 md:mt-14 md:grid-cols-[0.92fr_1.08fr] md:gap-12">
          <section className="pr-0 md:ml-10">
            <h2 className="mb-5 text-3xl font-bold uppercase tracking-[0.1em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("menu.mode")}
=======
        <div className="grid flex-1 content-start gap-8 mt-8 md:content-normal md:mt-14 md:grid-cols-[0.92fr_1.08fr] md:gap-12">
          <section className="pr-0 md:ml-10">
            <h2 className="mb-3 whitespace-nowrap text-3xl font-bold uppercase tracking-[0.1em] md:mb-5 md:text-5xl text-foreground">
              Режим игры
>>>>>>> origin/light
            </h2>
            <div className="mb-4 h-px w-full bg-foreground/20 md:mb-8" />

            <div className="flex flex-col gap-5 md:gap-10">
              {presetModes.map((mode) => {
                const isSelected = selectedMode === mode.id

                return (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className="flex flex-col items-start gap-2 text-left"
                  >
<<<<<<< HEAD
                    <span className={modeClass(isSelected)}>{t(`mode.${mode.id}`)}</span>
                    <span className="ml-6 text-xl leading-tight tracking-[0.08em] text-zinc-500 md:whitespace-nowrap md:text-3xl md:leading-none">
                      {t(`mode.${mode.id}.desc`)}
=======
                    <span className={modeClass(isSelected)}>{mode.label}</span>
                    <span className="ml-3 text-xl md:ml-6 md:whitespace-nowrap md:text-3xl leading-none tracking-[0.08em] text-zinc-500">
                      {mode.description}
>>>>>>> origin/light
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

<<<<<<< HEAD
          <section className="pl-2">
            <div className="mb-5 text-3xl font-bold uppercase tracking-[0.18em] text-white md:whitespace-nowrap md:text-5xl">
                {t("menu.custom")}
=======
          <section className="md:pl-2">
            <div className="mb-3 text-3xl font-bold uppercase tracking-[0.18em] text-white md:mb-5 md:whitespace-nowrap md:text-5xl">
                Индивидуальная настройка
>>>>>>> origin/light
            </div>
            <div className="mb-4 h-px w-full bg-foreground/20 md:mb-8" />

<<<<<<< HEAD
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.lives")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-10 md:pl-0">
=======
            <div className="flex flex-col gap-5 md:gap-10">
              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Жизни</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-10">
>>>>>>> origin/light
                  {[1, 3, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCustom({ lives: num })}
<<<<<<< HEAD
                      className={`${optionClass(isCustom && customSettings.lives === num)}`}
=======
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.lives === num)}`}
>>>>>>> origin/light
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

<<<<<<< HEAD
              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.input")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-12 md:pl-0">
=======
              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Способ ввода</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-12">
>>>>>>> origin/light
                  {inputMethodChoices.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setCustom({ inputMethod: method.id })}
<<<<<<< HEAD
                      className={`${optionClass(isCustom && customSettings.inputMethod === method.id)}`}
=======
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.inputMethod === method.id)}`}
>>>>>>> origin/light
                    >
                      {t(`input.${method.id}`)}
                    </button>
                  ))}
                </div>
              </div>

<<<<<<< HEAD
              <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr] md:items-baseline">
                <p className="whitespace-nowrap text-3xl leading-none tracking-[0.08em] text-white md:text-5xl">{t("menu.hints")}</p>
                <div className="flex flex-wrap gap-8 pl-6 md:justify-center md:gap-10 md:pl-0">
=======
              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Подсказки</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-10">
>>>>>>> origin/light
                  {difficultyChoices.map((diff) => (
                    <button
                      key={diff.id}
                      onClick={() => setCustom({ difficulty: diff.id })}
<<<<<<< HEAD
                      className={`${optionClass(isCustom && customSettings.difficulty === diff.id)}`}
=======
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.difficulty === diff.id)}`}
>>>>>>> origin/light
                    >
                      {t(`hints.${diff.id}`)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <Link href={gameUrl} className={actionButtonClass}>
          {t("menu.start")}
        </Link>
      </div>
    </main>
  )
}
