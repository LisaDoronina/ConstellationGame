// Run: node app/game/engine.test.mjs
import assert from "node:assert/strict"
import { constellations } from "./constellations-data.js"
import { startGame, playerMove, modelMove } from "./engine.js"

for (let i = 0; i < 2000; i++) {
  let state = startGame(3)
  assert.notEqual(state.finish, state.start)
  assert(!constellations[state.start].includes(state.finish))

  const bad = playerMove(state, "нет такого")
  assert.equal(bad.player_lives, 2)
  assert.equal(bad.player_turn, true)
  assert.equal(playerMove(state, state.start).player_lives, 2) // already visited

  while (!state.game_over) {
    const open = state.neighbors.filter((name) => !state.path.includes(name))
    if (state.player_turn) {
      state = playerMove(state, `  ${open[0].toUpperCase()} `)
    } else {
      const next = modelMove(state)
      assert(open.includes(next.current))
      if (open.includes(state.finish)) assert.equal(next.current, state.finish)
      state = next
    }
    assert.equal(state.player_lives, 3)
    assert.equal(new Set(state.path).size, state.path.length)
  }
}

let dying = startGame(1)
dying = playerMove(dying, "")
assert.equal(dying.game_over, true)
assert.equal(playerMove(dying, dying.neighbors[0]), dying)

console.log("engine ok")
