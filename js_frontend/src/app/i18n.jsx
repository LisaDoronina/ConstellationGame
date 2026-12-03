"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { englishNames } from "./game/english-names"

const STRINGS = {
  ru: {
    title: "Созвездия — Игра",
    loading: "Загрузка...",
    start: "Старт",
    finish: "Финиш",
    rules: "Правила",
    back: "Назад",
    toggle: "English",
    "menu.title": "Созвездия",
    "menu.mode": "Режим игры",
    "menu.custom": "Индивидуальная настройка",
    "menu.lives": "Жизни",
    "menu.input": "Способ ввода",
    "menu.hints": "Подсказки",
    "menu.map": "Карта",
    "map.off": "нет",
    "map.on": "да",
    "map.names": "с названиями",
    "menu.start": "Начать",
    "mode.easy": "Легкий",
    "mode.easy.desc": "5 жизней, подсказки, из списка",
    "mode.normal": "Средний",
    "mode.normal.desc": "3 жизни, подсказки",
    "mode.hard": "Сложный",
    "mode.hard.desc": "3 жизни, нет подсказок",
    "hints.easy": "да",
    "hints.medium": "нет",
    "input.type": "вручную",
    "input.select": "из списка",
    "rules.title": "Правила",
    "rules.goal": "Цель игры",
    "rules.goal.text":
      "Дойти от начального созвездия до конечного, перемещаясь только по соседним созвездиям. Побеждает тот, кто первым достигает финиша.",
    "rules.flow": "Ход игры",
    "rules.flow.text": "Вы и ИИ по очереди называете созвездия. Ход должен вести в соседнее созвездие.",
    "rules.mistakes": "Ошибки",
    "rules.mistakes.text": "Неверный ход, уже использованное или несуществующее созвездие отнимает одну жизнь.",
    "rules.end": "Победа и поражение",
    "rules.end.text":
      "Игра завершается, когда кто-то достигает финишного созвездия, когда заканчиваются жизни или когда больше нет допустимых ходов.",
    "game.current": "Текущее созвездие",
    "game.yourTurn": "Ваш ход",
    "game.placeholder": "Введите созвездие...",
    "game.tabHint": "Tab для автодополнения",
    "game.noMoves": "Нет доступных ходов",
    "game.lives": "Жизни",
    "game.used": "Уже названо",
    "game.unused": "Ещё не названо",
    "game.unknown": "Нет такого созвездия",
    "game.end": "Завершить",
    "game.thinking": "ИИ думает",
    "result.won": "Победа",
    "result.lost": "Поражение",
    "result.unknown": "Неизвестная причина",
    "result.noImage": "Изображение маршрута недоступно",
    "result.home": "На главную",
    "result.map": "Маршрут партии",
    "game.insert": "Подставить",
    "reason.endedEarly": "Игра завершена досрочно",
    "reason.reached": "Вы достигли конечного созвездия",
    "reason.aiReached": "ИИ достиг конечного созвездия",
    "reason.noLives": "Закончились жизни",
    "reason.aiNoLives": "У ИИ закончились жизни",
    "reason.noMoves": "Нет доступных ходов",
  },
  en: {
    title: "Constellations — Game",
    loading: "Loading...",
    start: "Start",
    finish: "Finish",
    rules: "Rules",
    back: "Back",
    toggle: "Русский",
    "menu.title": "Constellations",
    "menu.mode": "Game mode",
    "menu.custom": "Custom setup",
    "menu.lives": "Lives",
    "menu.input": "Input method",
    "menu.hints": "Hints",
    "menu.map": "Map",
    "map.off": "no",
    "map.on": "yes",
    "map.names": "with names",
    "menu.start": "Play",
    "mode.easy": "Easy",
    "mode.easy.desc": "5 lives, hints, pick from a list",
    "mode.normal": "Medium",
    "mode.normal.desc": "3 lives, hints",
    "mode.hard": "Hard",
    "mode.hard.desc": "3 lives, no hints",
    "hints.easy": "yes",
    "hints.medium": "no",
    "input.type": "typing",
    "input.select": "from a list",
    "rules.title": "Rules",
    "rules.goal": "Goal",
    "rules.goal.text":
      "Get from the starting constellation to the target one, moving only between neighbouring constellations. Whoever reaches the finish first wins.",
    "rules.flow": "How it works",
    "rules.flow.text": "You and the AI take turns naming constellations. Each move must lead to a neighbouring constellation.",
    "rules.mistakes": "Mistakes",
    "rules.mistakes.text":
      "A wrong move, a constellation that was already used, or one that does not exist costs one life.",
    "rules.end": "Winning and losing",
    "rules.end.text":
      "The game ends when someone reaches the finish, when lives run out, or when there are no legal moves left.",
    "game.current": "Current constellation",
    "game.yourTurn": "Your turn",
    "game.placeholder": "Type a constellation...",
    "game.tabHint": "Tab to autocomplete",
    "game.noMoves": "No moves available",
    "game.lives": "Lives",
    "game.used": "Already named",
    "game.unused": "Not named yet",
    "game.unknown": "Unknown constellation",
    "game.end": "End game",
    "game.thinking": "The AI is thinking",
    "result.won": "Victory",
    "result.lost": "Defeat",
    "result.unknown": "Unknown reason",
    "result.noImage": "Route image unavailable",
    "result.home": "Home",
    "result.map": "Route of the game",
    "game.insert": "Insert",
    "reason.endedEarly": "Game ended early",
    "reason.reached": "You reached the target constellation",
    "reason.aiReached": "The AI reached the target constellation",
    "reason.noLives": "You ran out of lives",
    "reason.aiNoLives": "The AI ran out of lives",
    "reason.noMoves": "No moves available",
  },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState("ru")

  // The static page is rendered in Russian; a saved choice is applied after hydration.
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "en") setLang("en")
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = STRINGS[lang].title
  }, [lang])

  const choose = (next) => {
    setLang(next)
    try {
      localStorage.setItem("lang", next)
    } catch {}
  }

  const t = useCallback((key) => STRINGS[lang][key] ?? key, [lang])
  // Constellation ids are Russian everywhere; this is the name to show.
  const name = useCallback((ru) => (lang === "en" ? englishNames[ru] ?? ru : ru), [lang])

  return <LangContext.Provider value={{ lang, choose, t, name }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

export function LangToggle() {
  const { lang, choose, t } = useLang()

  return (
    <button
      type="button"
      onClick={() => choose(lang === "ru" ? "en" : "ru")}
      aria-label={t("toggle")}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-50 text-2xl uppercase tracking-[0.18em] origin-left text-zinc-300 transition-all duration-200 hover:scale-105 hover:text-zinc-100 md:bottom-12 md:left-16 md:text-4xl"
    >
      {lang === "ru" ? "EN" : "RU"}
    </button>
  )
}
