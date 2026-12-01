// Display names for the English UI. The game itself keeps the Russian names as ids
// (URLs, the graph and the sky-map boundaries all use them); only what is shown changes.
import shortToFullNames from "./short-to-full-names.js"

// IAU abbreviation -> official English name, the same keys as short-to-full-names.js.
const byAbbreviation = {
  And: "Andromeda", Ant: "Antlia", Aps: "Apus", Aql: "Aquila", Aqr: "Aquarius", Ara: "Ara",
  Ari: "Aries", Aur: "Auriga", Boo: "Boötes", Cae: "Caelum", Cam: "Camelopardalis", Cap: "Capricornus",
  Car: "Carina", Cas: "Cassiopeia", Cen: "Centaurus", Cep: "Cepheus", Cet: "Cetus", Cha: "Chamaeleon",
  Cir: "Circinus", CMa: "Canis Major", CMi: "Canis Minor", Cnc: "Cancer", Col: "Columba",
  Com: "Coma Berenices", CrA: "Corona Australis", CrB: "Corona Borealis", Crt: "Crater", Cru: "Crux",
  Crv: "Corvus", CVn: "Canes Venatici", Cyg: "Cygnus", Del: "Delphinus", Dor: "Dorado", Dra: "Draco",
  Equ: "Equuleus", Eri: "Eridanus", For: "Fornax", Gem: "Gemini", Gru: "Grus", Her: "Hercules",
  Hor: "Horologium", Hya: "Hydra", Hyi: "Hydrus", Ind: "Indus", Lac: "Lacerta", Leo: "Leo",
  Lep: "Lepus", Lib: "Libra", LMi: "Leo Minor", Lup: "Lupus", Lyn: "Lynx", Lyr: "Lyra", Men: "Mensa",
  Mic: "Microscopium", Mon: "Monoceros", Mus: "Musca", Nor: "Norma", Oct: "Octans", Oph: "Ophiuchus",
  Ori: "Orion", Pav: "Pavo", Peg: "Pegasus", Per: "Perseus", Phe: "Phoenix", Pic: "Pictor",
  PsA: "Piscis Austrinus", Psc: "Pisces", Pup: "Puppis", Pyx: "Pyxis", Ret: "Reticulum", Scl: "Sculptor",
  Sco: "Scorpius", Sct: "Scutum", Ser: "Serpens", Sex: "Sextans", Sge: "Sagitta", Sgr: "Sagittarius",
  Tau: "Taurus", Tel: "Telescopium", TrA: "Triangulum Australe", Tri: "Triangulum", Tuc: "Tucana",
  UMa: "Ursa Major", UMi: "Ursa Minor", Vel: "Vela", Vir: "Virgo", Vol: "Volans", Vul: "Vulpecula",
}

// Russian name -> English name.
export const englishNames = Object.fromEntries(
  Object.entries(shortToFullNames).map(([abbreviation, russian]) => [russian, byAbbreviation[abbreviation]])
)

// Lower case and without accents, so "Bootes" matches "Boötes".
export const fold = (text) => text.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
