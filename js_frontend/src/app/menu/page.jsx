"use client"

import { useState } from "react"
import Link from "next/link"

const presetModes = [
  { id: "easy", label: "Легкий", description: "5 жизней, подсказки, из списка" },
  { id: "normal", label: "Средний", description: "3 жизни, подсказки" },
  { id: "hard", label: "Сложный", description: "3 жизни, нет подсказок" },
]

const difficultyChoices = [
  { id: "easy", label: "да" },
  { id: "medium", label: "нет" },
]

const inputMethodChoices = [
  { id: "type", label: "вручную" },
  { id: "select", label: "из списка" },
]

const actionButtonClass =
  "pointer-events-auto z-50 mt-8 self-end md:fixed md:bottom-12 md:right-16 md:mt-0 md:self-auto origin-right whitespace-nowrap text-right text-3xl uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"

const homeButtonClass =
  "absolute top-4 left-4 md:fixed md:top-12 md:left-16 z-50 origin-left whitespace-nowrap text-2xl md:text-4xl uppercase tracking-[0.12em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105"

const rulesButtonClass =
  "absolute top-4 right-4 md:fixed md:top-12 md:right-16 z-50 origin-right text-right text-2xl uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"

export default function MenuPage() {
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
      isSelected ? "text-3xl font-normal md:text-5xl" : "text-2xl font-normal hover:scale-105 md:text-4xl"
    }`

  const optionClass = (isSelected) =>
    `origin-left whitespace-nowrap uppercase tracking-[0.08em] transition-all duration-200 hover:scale-110 hover:text-zinc-200 ${
      isSelected ? "text-white underline decoration-2 underline-offset-8" : "text-zinc-500"
    }`

  return (
    <main className="relative isolate min-h-screen bg-background md:h-screen md:overflow-y-auto">
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[#070b16]/65" />
      <div className="mx-auto flex min-h-screen w-full flex-col px-4 pt-16 pb-6 md:h-full md:min-h-0 md:px-18 md:py-12">
        <div className="pointer-events-none text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:text-7xl">
          Созвездия
        </div>
        <a href="https://astroolymp.com/" className={homeButtonClass}>
          ← StellarTask
        </a>
        <Link href="/rules?returnTo=/menu" className={rulesButtonClass}>
          Правила
        </Link>

        <div className="grid flex-1 content-start gap-8 mt-8 md:content-normal md:mt-14 md:grid-cols-[0.92fr_1.08fr] md:gap-12">
          <section className="pr-0 md:ml-10">
            <h2 className="mb-3 whitespace-nowrap text-3xl font-bold uppercase tracking-[0.1em] md:mb-5 md:text-5xl text-foreground">
              Режим игры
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
                    <span className={modeClass(isSelected)}>{mode.label}</span>
                    <span className="ml-3 text-xl md:ml-6 md:whitespace-nowrap md:text-3xl leading-none tracking-[0.08em] text-zinc-500">
                      {mode.description}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="md:pl-2">
            <div className="mb-3 text-3xl font-bold uppercase tracking-[0.18em] text-white md:mb-5 md:whitespace-nowrap md:text-5xl">
                Индивидуальная настройка
            </div>
            <div className="mb-4 h-px w-full bg-foreground/20 md:mb-8" />

            <div className="flex flex-col gap-5 md:gap-10">
              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Жизни</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-10">
                  {[1, 3, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCustom({ lives: num })}
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.lives === num)}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Способ ввода</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-12">
                  {inputMethodChoices.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setCustom({ inputMethod: method.id })}
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.inputMethod === method.id)}`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-[auto_1fr]">
                <p className="whitespace-nowrap text-3xl md:text-5xl leading-none tracking-[0.08em] text-white">Подсказки</p>
                <div className="flex flex-wrap gap-8 md:justify-center md:gap-10">
                  {difficultyChoices.map((diff) => (
                    <button
                      key={diff.id}
                      onClick={() => setCustom({ difficulty: diff.id })}
                      className={`text-2xl md:text-4xl ${optionClass(isCustom && customSettings.difficulty === diff.id)}`}
                    >
                      {diff.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <Link href={gameUrl} className={actionButtonClass}>
          Начать
        </Link>
      </div>
    </main>
  )
}
