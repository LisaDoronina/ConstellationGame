// Browser port of services/cpp_core/src/engine/game_engine.cpp; keeps the same state shape.
import { constellations } from "./constellations-data.js"
import { englishNames, fold } from "./english-names.js"

const names = Object.keys(constellations)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

// Accepts the Russian name or the English one (case and accents ignored) and returns the Russian id.
export function findName(input) {
  const wanted = input.trim().toLowerCase()
  const folded = fold(input)
  return names.find((name) => name.toLowerCase() === wanted || (englishNames[name] && fold(englishNames[name]) === folded))
}

function withStatus(state) {
  const neighbors = constellations[state.current]
  const game_over =
    state.current === state.finish ||
    state.player_lives <= 0 ||
    state.model_lives <= 0 ||
    neighbors.every((name) => state.path.includes(name))
  return { ...state, neighbors, game_over }
}

export function startGame(lives) {
  const start = pick(names)
  const finish = pick(names.filter((name) => name !== start && !constellations[start].includes(name)))
  return withStatus({
    start,
    finish,
    current: start,
    player_lives: lives,
    model_lives: lives,
    player_turn: true,
    path: [start],
  })
}

function applyMove(state, name) {
  return withStatus({ ...state, current: name, path: [...state.path, name], player_turn: !state.player_turn })
}

export function playerMove(state, input) {
  if (!state.player_turn || state.game_over) return state
  const name = findName(input)
  if (!name || !constellations[state.current].includes(name) || state.path.includes(name)) {
    return withStatus({ ...state, player_lives: state.player_lives - 1 })
  }
  return applyMove(state, name)
}

// Takes the finish if it is adjacent, otherwise a random unvisited neighbour.
export function modelMove(state) {
  if (state.player_turn || state.game_over) return state
  const open = constellations[state.current].filter((name) => !state.path.includes(name))
  return applyMove(state, open.includes(state.finish) ? state.finish : pick(open))
}
