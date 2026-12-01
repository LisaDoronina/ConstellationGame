// SVG version of services/src/path_builder.py: RA 360→0 left to right, Dec −90→90.
import boundaries from "./boundaries.json"
<<<<<<< HEAD
import { useLang } from "../i18n"
=======
import { centerOffset, mapX } from "./projection"
>>>>>>> origin/light

const GREEN = "#29d17d"
// Enough 360° copies to fill the map at any turn.
const SHIFTS = [-720, -360, 0, 360, 720]

// Removes the 360→0 jumps so that a shape stays continuous; the SHIFTS copies cover the wrap.
function unwrap(points) {
  let previous = points[0][0]
  return points.map(([ra, dec]) => {
    previous = ra + 360 * Math.round((previous - ra) / 360)
    return [previous, dec]
  })
}

const toSvg = (points, shift = 0) =>
  points.map(([ra, dec]) => `${(360 - ra - shift) * 2},${(90 - dec) * 2}`).join(" ")

const shapes = Object.entries(boundaries).flatMap(([name, parts]) =>
  parts.map((part) => {
    const outline = unwrap([...part, part[0]])
    const first = outline[0]
    const last = outline[outline.length - 1]
    let fill = outline
    // An outline that goes all the way round encloses a pole, so close the fill through it.
    if (Math.abs(last[0] - first[0]) > 180) {
      const pole = first[1] > 0 ? 90 : -90
      fill = [...outline, [last[0], pole], [first[0], pole]]
    }
    return { name, outline, fill }
  })
)

function center(name) {
  if (name === "Скульптор") return [10.4, -32.12]
  let points = boundaries[name].flat()
  const ras = points.map(([ra]) => ra)
  if (Math.max(...ras) - Math.min(...ras) > 180) {
    const right = points.filter(([ra]) => ra < 180)
    const left = points.filter(([ra]) => ra >= 180)
    points = right.length >= left.length ? right : left
  }
  return [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / points.length)
}

function Label({ x, dec, children }) {
  return (
    <text
      x={Math.min(Math.max(x, 24), 696)}
      y={Math.max((90 - dec) * 2 - 8, 12)}
      textAnchor="middle"
      fontSize="12"
      fontWeight="bold"
      fill="#5eeaa0"
      stroke="#0a5c2e"
      strokeWidth="2.5"
      paintOrder="stroke"
    >
      {children}
    </text>
  )
}

function Dot({ x, dec, color }) {
  return <circle cx={x} cy={(90 - dec) * 2} r="3.5" fill={color} />
}

export default function SkyMap({ path, target, moveOwners }) {
  const { t } = useLang()
  // moveOwners[i] made the move that reached path[i + 1].
  const stops = path
    .map((name, i) => ({ name, owner: moveOwners[i - 1] }))
    .filter(({ name }) => Object.hasOwn(boundaries, name))
    .map((stop) => ({ ...stop, at: center(stop.name) }))
  const line = stops.length > 1 ? unwrap(stops.map((stop) => stop.at)) : []
  const visited = new Set(stops.map((stop) => stop.name))
  const finish = Object.hasOwn(boundaries, target) ? center(target) : null
  const ras = (line.length ? line : stops.map((stop) => stop.at)).map(([ra]) => ra)
  const offset = centerOffset(ras.length || !finish ? ras : [finish[0]])
  const place = ([ra, dec]) => ({ x: mapX(ra, offset), dec })

  return (
<<<<<<< HEAD
    <svg viewBox="0 0 720 360" className="h-auto w-full bg-[#090b17]" role="img" aria-label={t("result.map")}>
=======
    <svg viewBox="0 0 720 360" className="h-auto w-full bg-[#090b17]" overflow="hidden" role="img" aria-label="Маршрут партии">
>>>>>>> origin/light
      {SHIFTS.map((shift) => (
        <g key={shift}>
          {shapes.map(({ name, outline, fill }, i) => (
            <g key={i}>
              {visited.has(name) && <polygon points={toSvg(fill, shift + offset)} fill={GREEN} fillOpacity="0.18" />}
              <polyline points={toSvg(outline, shift + offset)} fill="none" stroke="white" strokeOpacity="0.75" strokeWidth="0.6" />
            </g>
          ))}
        </g>
      ))}
      {line.length > 0 &&
        SHIFTS.map((shift) => (
          <polyline key={shift} points={toSvg(line, shift + offset)} fill="none" stroke={GREEN} strokeWidth="2" />
        ))}
      {stops.map((stop, i) => (
        <Dot key={i} {...place(stop.at)} color={stop.owner === "model" ? "#6fdcff" : GREEN} />
      ))}
<<<<<<< HEAD
      {stops.length > 0 && <Label at={stops[0].at}>{t("start")}</Label>}
      {Object.hasOwn(boundaries, target) && (
        <>
          <Dot at={center(target)} color={GREEN} />
          <Label at={center(target)}>{t("finish")}</Label>
=======
      {stops.length > 0 && <Label {...place(stops[0].at)}>Старт</Label>}
      {finish && (
        <>
          <Dot {...place(finish)} color={GREEN} />
          <Label {...place(finish)}>Финиш</Label>
>>>>>>> origin/light
        </>
      )}
    </svg>
  )
}
