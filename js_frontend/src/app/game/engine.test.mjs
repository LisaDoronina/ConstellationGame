// Run: node app/game/engine.test.mjs
import assert from "node:assert/strict"
import { constellations } from "./constellations-data.js"
<<<<<<< HEAD
import { startGame, playerMove, modelMove, findName } from "./engine.js"
import { englishNames } from "./english-names.js"
=======
import { startGame, playerMove, modelMove } from "./engine.js"
import { centerOffset, mapX } from "../result/projection.js"
>>>>>>> origin/light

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

<<<<<<< HEAD
// English names are accepted too (any case, accents optional) and map to the Russian id.
assert.equal(findName(" URSA major "), "Большая Медведица")
assert.equal(findName("Bootes"), "Волопас")
assert.equal(findName("Boötes"), "Волопас")
assert.equal(findName("nonsense"), undefined)
assert.equal(findName(""), undefined)
for (const name of Object.keys(constellations)) assert(englishNames[name], `no English name for ${name}`)
assert.equal(new Set(Object.values(englishNames)).size, Object.keys(constellations).length)
=======
// A route across RA 0h stays together in the middle of the result map.
const ras = [350, 370, 395]
assert.deepEqual(ras.map((ra) => mapX(ra, centerOffset(ras))), [405, 365, 315])
assert.equal(mapX(10, centerOffset([10])), 360)
assert.equal(centerOffset([]), 0)
>>>>>>> origin/light

console.log("engine ok")
