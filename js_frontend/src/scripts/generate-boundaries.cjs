// Converts the IAU boundary table into app/result/boundaries.json: { "Name": [[[ra, dec], ...]] }
const fs = require("node:fs")
const path = require("node:path")

const services = path.join(__dirname, "../../../services")
const names = require(path.join(services, "cpp_core/data/names.json"))
const byCode = Object.fromEntries(Object.entries(names).map(([code, name]) => [code.toUpperCase(), name]))

const polygons = {}
const rows = fs.readFileSync(path.join(services, "src/constellation_boundaries.txt"), "utf8").trim().split("\n")
for (const row of rows.slice(1)) {
  const [hms, dec, code] = row.split("|").map((cell) => cell.trim())
  const [h, m, s] = hms.split(/\s+/).map(Number)
  const ra = 15 * (h + m / 60 + s / 3600)
  ;(polygons[code] ??= []).push([Number(ra.toFixed(3)), Number(Number(dec).toFixed(3))])
}

const result = {}
for (const [code, points] of Object.entries(polygons)) {
  // Serpens is listed as two separate parts, SER1 and SER2.
  const name = byCode[code.replace(/\d$/, "")]
  if (!name) throw new Error(`Unknown constellation code ${code}`)
  ;(result[name] ??= []).push(points)
}

const missing = Object.values(names).filter((name) => !result[name])
if (missing.length) throw new Error(`No boundaries for ${missing}`)

fs.writeFileSync(path.join(__dirname, "../app/result/boundaries.json"), JSON.stringify(result))
console.log(`wrote ${Object.keys(result).length} constellations`)
