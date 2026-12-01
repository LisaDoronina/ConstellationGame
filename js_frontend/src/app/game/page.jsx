"use client"

import { useState, useEffect, useCallback, useRef, Suspense, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { allConstellations } from "./constellations-data"
import shortToFullNames from "./short-to-full-names"
import { startGame, playerMove, modelMove, findName } from "./engine"
import { fold } from "./english-names"
import { useLang } from "../i18n"

const topRightButtonClass =
<<<<<<< HEAD
  "fixed top-5 right-5 z-50 origin-right text-right text-2xl md:top-12 md:right-16 uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"

const bottomRightActionClass =
  "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 origin-right whitespace-nowrap text-right text-3xl md:bottom-12 md:right-16 uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"
=======
  "absolute top-4 right-4 md:fixed md:top-12 md:right-16 z-50 origin-right text-right text-2xl uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"

const bottomRightActionClass =
  "fixed bottom-4 right-4 md:bottom-12 md:right-16 z-50 origin-right whitespace-nowrap text-right text-3xl uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"
>>>>>>> origin/light

function toFullConstellationName(name) {
  if (typeof name !== "string") return name

  const normalizedName = name.trim()
  if (!normalizedName) return normalizedName

  const directMatch = shortToFullNames[normalizedName]
  if (directMatch) return directMatch

  const caseInsensitiveKey = Object.keys(shortToFullNames).find(
    (key) => key.toUpperCase() === normalizedName.toUpperCase()
  )

  return caseInsensitiveKey ? shortToFullNames[caseInsensitiveKey] : normalizedName
}

function ThinkingDots() {
  const { t } = useLang()
  return (
    <div
      className="mx-auto flex w-fit items-center justify-center gap-[14px]"
      aria-label={t("game.thinking")}
      role="status"
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="block h-4 w-3 rounded-full bg-zinc-300 will-change-transform"
          style={{
            animation: "thinkingBounce 0.9s ease-in-out infinite",
            animationDelay: `${index * 0.18}s`,
          }}
        />
      ))}
    </div>
  )
}

function asArray(value) {
  if (Array.isArray(value)) return value
  if (value == null) return []
  return [value]
}

function normalizeGameState(rawState, { initialLives, difficulty, inputMethod, previousState = null }) {
  if (!rawState || typeof rawState !== "object") return null

  const startConstellation =
    rawState.startConstellation ??
    rawState.start_constellation ??
    rawState.start ??
    previousState?.startConstellation

  const targetConstellation =
    rawState.targetConstellation ??
    rawState.target_constellation ??
    rawState.finish ??
    rawState.target ??
    previousState?.targetConstellation

  const currentConstellation =
    rawState.currentConstellation ??
    rawState.current_constellation ??
    rawState.current ??
    previousState?.currentConstellation ??
    startConstellation

  if (!startConstellation || !targetConstellation || !currentConstellation) {
    return null
  }

  const rawUsed =
    rawState.usedConstellations ??
    rawState.used_constellations ??
    rawState.used ??
    rawState.path ??
    previousState?.usedConstellations ??
    []

  const usedConstellations = rawUsed instanceof Set ? rawUsed : new Set(asArray(rawUsed))
  usedConstellations.add(startConstellation)
  usedConstellations.add(currentConstellation)

  const moves = Array.isArray(rawState.moves)
    ? rawState.moves
    : asArray(rawState.path)
        .slice(1)
        .map((constellation) => ({ player: "unknown", constellation }))

  const lives = Number(
    rawState.lives ??
      rawState.player_lives ??
      rawState.remainingLives ??
      previousState?.lives ??
      initialLives
  )
  const maxLives = Number(rawState.maxLives ?? rawState.max_lives ?? previousState?.maxLives ?? initialLives)

  const playerTurn = rawState.player_turn ?? rawState.isPlayerTurn
  const gameStatus =
    rawState.gameStatus ??
    rawState.status ??
    rawState.result ??
    (rawState.game_over
      ? currentConstellation === targetConstellation
        ? (playerTurn === false ? "won" : "lost")
        : Number(rawState.model_lives) <= 0
        ? "won"
        : Number(rawState.player_lives) <= 0
        ? "lost"
        : playerTurn === true
        ? "lost"
        : "won"
      : null) ??
    previousState?.gameStatus ??
    "playing"

  const endReason =
    rawState.endReason ??
    rawState.reason ??
    (rawState.game_over
      ? currentConstellation === targetConstellation
        ? "Вы достигли конечного созвездия"
        : Number(rawState.player_lives) <= 0
        ? "Закончились жизни"
        : Number(rawState.model_lives) <= 0
        ? "У ИИ закончились жизни"
        : "Нет доступных ходов"
      : "") ??
    previousState?.endReason ??
    ""

  return {
    startConstellation,
    targetConstellation,
    currentConstellation,
    usedConstellations,
    lives: Number.isFinite(lives) ? lives : initialLives,
    maxLives: Number.isFinite(maxLives) ? maxLives : initialLives,
    isPlayerTurn:
      typeof rawState.isPlayerTurn === "boolean"
        ? rawState.isPlayerTurn
        : typeof rawState.player_turn === "boolean"
        ? rawState.player_turn
        : gameStatus === "playing",
    gameStatus,
    endReason,
    moves,
    difficulty: rawState.difficulty ?? previousState?.difficulty ?? difficulty,
    inputMethod: rawState.inputMethod ?? previousState?.inputMethod ?? inputMethod,
    availableMoves: asArray(
      rawState.availableMoves ??
        rawState.available_moves ??
        rawState.validMoves ??
        rawState.neighborMoves ??
        rawState.neighbors ??
        []
    ).map(toFullConstellationName),
  }
}

function GameContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const inputRef = useRef(null)
  const { t, name, lang } = useLang()

  const lives = Math.max(1, Math.min(10, parseInt(searchParams.get("lives")) || 3))
  const difficulty = searchParams.get("difficulty") || "medium"
  const inputMethod = searchParams.get("inputMethod") || "type"
  const storageKey = `game:${lives}:${difficulty}:${inputMethod}`

  const [input, setInput] = useState("")
  const [feedback, setFeedback] = useState(null)
  const [game, setGame] = useState(null)
  const [endedEarly, setEndedEarly] = useState(false)
  const [autocomplete, setAutocomplete] = useState(null)
  const [checkResult, setCheckResult] = useState(null)

  const gameState = useMemo(() => {
    const state = normalizeGameState(game, { initialLives: lives, difficulty, inputMethod })
    return state && endedEarly
      ? { ...state, gameStatus: "lost", endReason: "Игра завершена досрочно" }
      : state
  }, [game, endedEarly, lives, difficulty, inputMethod])

  // An unfinished game survives a visit to the rules page (same tab only).
  useEffect(() => {
    let saved = null
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey))
    } catch {}
    setEndedEarly(false)
    setGame(saved || startGame(lives))
  }, [lives, storageKey])

  useEffect(() => {
    if (!game) return
    try {
      if (game.game_over || endedEarly) sessionStorage.removeItem(storageKey)
      else sessionStorage.setItem(storageKey, JSON.stringify(game))
    } catch {}
  }, [game, endedEarly, storageKey])

  useEffect(() => {
    if (!game || game.player_turn || game.game_over || endedEarly) return
    const timeout = setTimeout(() => setGame(modelMove(game)), 900)
    return () => clearTimeout(timeout)
  }, [game, endedEarly])

  useEffect(() => {
    if (!input.trim() || !gameState) {
      setAutocomplete(null)
      return
    }

    // Suggestions are in the language on screen; English also ignores accents.
    const norm = lang === "en" ? fold : (text) => text.toLowerCase()
    const typed = norm(input)
    const matches = allConstellations.map(name).filter((c) => norm(c).startsWith(typed))

    if (matches.length === 1 && norm(matches[0]) !== typed) {
      setAutocomplete(matches[0])
    } else {
      setAutocomplete(null)
    }
  }, [input, gameState, lang, name])

  // The input is disabled while the AI moves, which drops the cursor: give it back.
  useEffect(() => {
    if (gameState?.isPlayerTurn) inputRef.current?.focus()
  }, [gameState?.isPlayerTurn])

  const handleKeyDown = (e) => {
    if (e.key === "Tab" && autocomplete) {
      e.preventDefault()
      setInput(autocomplete)
      setAutocomplete(null)
    }
  }

  const acceptSuggestion = () => {
    setInput(autocomplete)
    setAutocomplete(null)
    // The tap moved focus to the button; take it back so the phone keyboard stays open.
    inputRef.current?.focus()
  }

  const showFeedback = useCallback((type) => {
    setFeedback(type)
    setTimeout(() => setFeedback(null), 400)
  }, [])

  const checkIfUsed = useCallback(() => {
    if (!gameState || !input.trim()) {
      setCheckResult(null)
      return
    }

    const guess = findName(input)
    if (!guess) {
      setCheckResult("unknown")
    } else if (gameState.usedConstellations.has(guess)) {
      setCheckResult("used")
    } else {
      setCheckResult("unused")
    }

    setTimeout(() => setCheckResult(null), 2000)
  }, [gameState, input])

  const submitMove = useCallback(
    (guess) => {
      if (!gameState || !gameState.isPlayerTurn || gameState.gameStatus !== "playing" || !guess) {
        return
      }

      setInput("")
      setAutocomplete(null)
      const next = playerMove(game, guess)
      setGame(next)
      showFeedback(next.player_lives < game.player_lives ? "error" : "success")
    },
    [game, gameState, showFeedback]
  )

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      submitMove(input.trim())
    },
    [input, submitMove]
  )

  const handleSelectConstellation = useCallback((name) => {
    setInput(name)
  }, [])

  const handleEndGame = useCallback(() => {
    if (gameState?.gameStatus === "playing") setEndedEarly(true)
  }, [gameState])

  useEffect(() => {
    if (gameState?.gameStatus !== "playing" && gameState?.gameStatus) {
      const timeout = setTimeout(() => {
        const path = [gameState.startConstellation, ...gameState.moves.map((move) => move.constellation)]
        const moveOwners = gameState.moves.map((move, i) => {
          if (move.player && move.player !== "unknown") return move.player
          // Infer: first move is player, then alternates (player, model, player, ...)
          return i % 2 === 0 ? "player" : "model"
        })

        const params = new URLSearchParams({
          result: gameState.gameStatus,
          reason: gameState.endReason,
          start: gameState.startConstellation,
          target: gameState.targetConstellation,
          path: JSON.stringify(path),
          moveOwners: JSON.stringify(moveOwners),
        })
        router.push(`/result?${params.toString()}`)
      }, 1500)
      return () => clearTimeout(timeout)
    }
  }, [gameState, router])

  if (!gameState) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-2xl tracking-[0.15em]">{t("loading")}</p>
      </main>
    )
  }

  const isPlaying = gameState.gameStatus === "playing"
  const neighborMoves = (gameState.availableMoves || []).filter((name) => !gameState.usedConstellations.has(name))
  const showNeighbors = inputMethod === "select"
  const showHints = gameState.difficulty === "easy"

  const gameParams = `lives=${lives}&difficulty=${difficulty}&inputMethod=${inputMethod}`
  const returnUrl = `/game?${gameParams}`

  return (
    <main
<<<<<<< HEAD
      className={`relative isolate min-h-dvh bg-background flex flex-col items-center px-5 pt-5 pb-28 transition-colors duration-300 overflow-x-hidden md:h-dvh md:px-14 md:py-12 md:overflow-hidden ${
        feedback === "success" ? "bg-green-950/30" : feedback === "error" ? "bg-red-950/30" : ""
      }`}
=======
      className="relative isolate min-h-[100dvh] md:h-screen bg-background flex flex-col items-center px-4 pt-4 pb-24 md:px-14 md:py-12 md:overflow-y-auto"
>>>>>>> origin/light
    >
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className={`pointer-events-none fixed inset-0 -z-10 transition-colors duration-300 ${
          feedback === "success" ? "bg-green-950/65" : feedback === "error" ? "bg-red-950/65" : "bg-[#070b16]/65"
        }`}
      />

      <Link href={`/rules?returnTo=${encodeURIComponent(returnUrl)}`} className={topRightButtonClass}>
        {t("rules")}
      </Link>

<<<<<<< HEAD
      <div className="relative z-10 mt-10 flex w-full max-w-6xl justify-between gap-4 md:mt-24 md:gap-8">
        <div className="flex flex-col gap-1 text-left">
          <p className="text-2xl font-bold tracking-[0.08em] text-white md:text-5xl">{t("start")}</p>
          <p className="text-2xl tracking-[0.08em] text-zinc-300 md:text-5xl">{name(gameState.startConstellation)}</p>
        </div>
        <div className="flex flex-col gap-1 text-right [&>p]:origin-right">
          <p className="text-2xl font-bold tracking-[0.08em] text-white md:text-5xl">{t("finish")}</p>
          <p className="text-2xl tracking-[0.08em] text-zinc-300 md:text-5xl">{name(gameState.targetConstellation)}</p>
=======
      <div className="relative z-10 mt-12 flex w-full max-w-6xl justify-between gap-4 md:mt-24 md:gap-8">
        <div className="flex flex-col gap-1 text-left">
          <p className="text-3xl md:text-5xl font-bold tracking-[0.08em] text-white">Старт</p>
          <p className="text-2xl md:text-5xl tracking-[0.08em] text-zinc-300">{gameState.startConstellation}</p>
        </div>
        <div className="flex flex-col gap-1 text-right [&>p]:origin-right">
          <p className="text-3xl md:text-5xl font-bold tracking-[0.08em] text-white">Финиш</p>
          <p className="text-2xl md:text-5xl tracking-[0.08em] text-zinc-300">{gameState.targetConstellation}</p>
>>>>>>> origin/light
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center w-full mt-6 md:-mt-12">
        <div className="mb-4 flex w-full max-w-3xl flex-col items-center gap-1 text-center [&>p]:origin-center">
          <p className="text-3xl tracking-[0.08em] text-white md:text-6xl text-bold">
<<<<<<< HEAD
            {t("game.current")}
          </p>
          <p className="text-4xl md:text-6xl font-bold text-foreground tracking-[0.12em] drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            {name(gameState.currentConstellation)}
=======
            Текущее созвездие
          </p>
          <p className="text-3xl md:text-6xl font-bold text-foreground tracking-[0.12em] drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            {gameState.currentConstellation}
>>>>>>> origin/light
          </p>
        </div>

        <div className="mb-4 flex w-full max-w-3xl flex-col items-center">
          <div className="mb-6 h-px w-24 bg-foreground/20 " />
          <div className="flex min-h-[2.5rem] items-center justify-center tracking-[0.1em] text-zinc-300">
            {!isPlaying ? (
              <p className="text-2xl md:text-4xl text-center origin-center">
                {gameState.gameStatus === "won" ? "Победа" : "Поражение"}
              </p>
            ) : !gameState.isPlayerTurn ? (
              <ThinkingDots />
            ) : (
<<<<<<< HEAD
              <p className="text-3xl text-center origin-center md:text-4xl">{t("game.yourTurn")}</p>
=======
              <p className="text-2xl md:text-4xl text-center origin-center">Ваш ход</p>
>>>>>>> origin/light
            )}
          </div>
        </div>

        <div className="w-full max-w-xl mb-4 flex items-end gap-3 md:gap-6">
          <form onSubmit={handleSubmit} className="min-w-0 flex-1">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("game.placeholder")}
                autoCapitalize="words"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
                disabled={!gameState.isPlayerTurn || gameState.gameStatus !== "playing"}
<<<<<<< HEAD
                className="relative z-10 w-full bg-transparent border-b-2 border-foreground/30 text-foreground text-left text-3xl md:text-4xl py-2 tracking-[0.08em] placeholder:text-zinc-600 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
              />
              {autocomplete && autocomplete.toLowerCase() !== input.toLowerCase() && (
                <div className="absolute inset-0 flex items-center pointer-events-none">
                  <span className="text-3xl md:text-4xl text-zinc-500 tracking-[0.08em]">
=======
                className="relative z-10 w-full bg-transparent border-b-2 border-foreground/30 text-foreground text-left text-2xl md:text-4xl py-2 tracking-[0.08em] placeholder:text-zinc-600 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
              />
              {autocomplete && autocomplete.toLowerCase() !== input.toLowerCase() && (
                <div className="absolute inset-0 z-20 flex items-center pointer-events-none">
                  <span className="text-2xl md:text-4xl text-zinc-500 tracking-[0.08em]">
>>>>>>> origin/light
                    <span className="invisible">{input}</span>
                    <button
                      type="button"
                      onClick={acceptSuggestion}
                      disabled={!gameState.isPlayerTurn || gameState.gameStatus !== "playing"}
                      aria-label={`Подставить ${autocomplete}`}
                      className="pointer-events-auto cursor-pointer py-2"
                    >
                      {autocomplete.slice(input.length)}
                    </button>
                  </span>
                </div>
              )}
            </div>
<<<<<<< HEAD
            {autocomplete && <p className="hidden md:block text-2xl text-zinc-500 mt-2 text-left tracking-[0.08em]">{t("game.tabHint")}</p>}
            {/* phones have no Tab key: one tap plays the suggested move */}
            {autocomplete && (
              <button
                type="button"
                onClick={() => submitMove(autocomplete)}
                className="mt-3 min-h-11 text-2xl text-zinc-300 tracking-[0.08em] underline decoration-1 underline-offset-4 md:hidden"
              >
                {autocomplete}
              </button>
            )}
=======
            {autocomplete && <p className="hidden md:inline-block text-2xl text-zinc-500 mt-2 text-left tracking-[0.08em]">Tab для автодополнения</p>}
>>>>>>> origin/light
          </form>

          {showHints && (
            <div className="shrink-0 relative flex items-end pb-2 z-20">
              <button
                type="button"
                onClick={checkIfUsed}
                disabled={!input.trim()}
<<<<<<< HEAD
                className="text-3xl md:text-4xl cursor-pointer transition-all duration-200 grayscale opacity-60 hover:opacity-100 hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed"
=======
                className="text-2xl md:text-4xl cursor-pointer transition-all duration-200 grayscale opacity-60 hover:opacity-100 hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed"
>>>>>>> origin/light
                style={{ transform: 'scaleX(1)' }}
              >
                🔍
              </button>
            </div>
          )}
        </div>

        {/* Hidden, not removed, while the AI thinks: the page does not jump. */}
        {showNeighbors && (
<<<<<<< HEAD
          <div className="mb-8 -mt-2 text-center max-w-4xl">
            <div className="mx-auto flex flex-wrap justify-center gap-x-2 gap-y-2 md:gap-x-4 md:gap-y-3 md:px-4">
              {neighborMoves.map((move) => (
                <button
                  key={move}
                  onClick={() => setInput(name(move))}
                  className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-xl leading-none transition-colors tracking-[0.06em] text-foreground/70 hover:text-foreground"
=======
          <div className={`mb-8 -mt-2 text-center max-w-4xl ${isPlaying && gameState.isPlayerTurn ? "" : "invisible"}`}>
            <div className="mx-auto flex flex-wrap justify-center gap-x-4 gap-y-3 px-4">
              {neighborMoves.map((move) => (
                <button
                  key={move}
                  onClick={() => setInput(move)}
                  className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-xl md:text-3xl leading-none transition-colors tracking-[0.06em] text-foreground/70 hover:text-foreground"
>>>>>>> origin/light
                >
                  {name(move)}
                </button>
              ))}
              {neighborMoves.length === 0 && (
                <p className="text-lg text-muted-foreground tracking-[0.1em]">{t("game.noMoves")}</p>
              )}
            </div>
          </div>
        )}
      </div>


<<<<<<< HEAD
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-50 flex flex-col items-start md:bottom-12 md:left-16">
        <p className="text-muted-foreground/60 mb-1 uppercase tracking-[0.15em] text-2xl md:text-3xl">
          {t("game.lives")}
=======
      <div className="fixed bottom-4 left-4 md:bottom-12 md:left-16 z-50 flex flex-col items-start">
        <p className="text-muted-foreground/60 mb-1 uppercase tracking-[0.15em] text-xl md:text-3xl">
          Жизни
>>>>>>> origin/light
        </p>
        <div className="flex gap-2">
          {Array.from({ length: gameState.maxLives }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                i < gameState.lives ? "bg-foreground" : "bg-foreground/20"
              }`}
            />
          ))}
        </div>
      </div>

      {checkResult && (
<<<<<<< HEAD
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 md:bottom-12">
          <p className={`text-2xl md:text-4xl tracking-[0.08em] whitespace-nowrap ${
            checkResult === "used" ? "text-amber-500" : "text-zinc-400"
          }`}>
            {checkResult === "used" ? t("game.used") : t("game.unused")}
=======
        <div className="fixed bottom-20 md:bottom-12 left-1/2 -translate-x-1/2 z-50">
          <p className={`text-2xl md:text-4xl tracking-[0.08em] whitespace-nowrap ${
            checkResult === "used" ? "text-amber-500" : "text-zinc-400"
          }`}>
            {{ used: "Уже названо", unused: "Ещё не названо", unknown: "Нет такого созвездия" }[checkResult]}
>>>>>>> origin/light
          </p>
        </div>
      )}

      {/* End game button - bottom right with padding */}
      <button
        onClick={handleEndGame}
        className={bottomRightActionClass}
      >
        {t("game.end")}
      </button>

      <style jsx global>{`
        @keyframes thinkingBounce {
          0%,
          60%,
          100% {
            transform: translateY(0);
          }

          30% {
            transform: translateY(-12px);
          }
        }
      `}</style>
    </main>
  )
}

export default function GamePage() {
  const { t } = useLang()
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground text-2xl tracking-[0.15em]">{t("loading")}</p>
        </main>
      }
    >
      <GameContent />
    </Suspense>
  )
}

