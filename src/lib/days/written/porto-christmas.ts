import type { WrittenDay } from "./written-day";
import { PORTO_START_REQUEST } from "./quick-starts";

/**
 * Porto's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6 January
 * (generation 8c7c6f95-f578-4c01-80b5-365dddd1f246). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const PORTO_CHRISTMAS_DAY: WrittenDay = {
  request: { ...PORTO_START_REQUEST, date: "2026-12-20" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "early",
      company: "partner",
    },
    dek: "A slow Porto day that begins with coffee near the Clérigos tower, drops through the Ribeira to the river, crosses the Dom Luís I bridge to the cellars of Vila Nova de Gaia and ends over a long early dinner back across the water.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 50,
        place: {
          name: "Coffee on Rua das Flores",
          kind: "coffee",
          neighborhood: "Baixa",
          coordinates: {
            lat: 41.1456,
            lng: -8.6119,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Espresso machines, shutters going up, slow steps on the stone.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The street is narrow, so the sun reaches the pavement only for a short stretch of the late morning and the rest is soft shade.",
          },
          summary:
            "Mid-morning is when the street fills with the first coffees: a bica and a pastel de nata at a counter or a small table, before the lunch crowd arrives.",
          aesthetic: ["granite", "tiled facades"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "11:00",
        durationMinutes: 60,
        place: {
          name: "Igreja de Santo Ildefonso",
          kind: "sacred",
          neighborhood: "Batalha",
          coordinates: {
            lat: 41.1469,
            lng: -8.605,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Footsteps on the square, a bell now and then, quiet at the door.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "afternoon",
            note: "The tiled facade faces the square and catches the sun as it moves round, so the blue panels read best later in the day; in the morning they sit in even light.",
          },
          summary:
            "A church faced in blue and white tile, on a small square where the morning is unhurried; stepping inside is kept short on a Sunday, when services are held.",
          aesthetic: ["azulejo", "granite"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "12:10",
        durationMinutes: 80,
        place: {
          name: "Palácio da Bolsa and Ribeira",
          kind: "walk",
          neighborhood: "Ribeira",
          coordinates: {
            lat: 41.1409,
            lng: -8.6154,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Water against the quay, gulls overhead, a street musician somewhere.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "The riverfront opens to the south, so the colored houses facing the water get full midday sun and the quay is bright and warm in the winter light.",
          },
          summary:
            "A slow walk down the steps and lanes to the quay, with the colored house fronts and the bridge above, timed for the sun on the river at midday.",
          aesthetic: ["colored facades", "stone quay"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "13:40",
        durationMinutes: 80,
        place: {
          name: "Bacalhau on Cais da Ribeira",
          kind: "food",
          neighborhood: "Ribeira",
          coordinates: {
            lat: 41.1405,
            lng: -8.6148,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Plates set down, talk in several languages, doors opening onto the quay.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "Tables along the quay face the river and take the low winter sun straight on through the early afternoon.",
          },
          summary:
            "Lunch hour on the quay: salt cod, grilled sardines when they are in season and a jug of vinho verde, served from the early afternoon onward.",
          aesthetic: ["stone", "river view"],
        },
        dependsOn: ["dinner", "travel"],
      },
      {
        startTime: "15:10",
        durationMinutes: 50,
        place: {
          name: "Ponte Dom Luís I",
          kind: "viewpoint",
          neighborhood: "Ribeira",
          coordinates: {
            lat: 41.1397,
            lng: -8.6094,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Trams rattling past, wind off the river, footsteps on iron.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "afternoon",
            note: "The sun sits lower from the south and west in the afternoon, so the iron arch is lit from the side and the river below turns bronze.",
          },
          summary:
            "Crossing the upper deck gives the best view of the river and both banks, and the afternoon sun lights the Ribeira house fronts behind you.",
          aesthetic: ["iron", "granite"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "16:10",
        durationMinutes: 90,
        place: {
          name: "Port Cellars of Vila Nova de Gaia",
          kind: "walk",
          neighborhood: "Vila Nova de Gaia",
          coordinates: {
            lat: 41.1376,
            lng: -8.6154,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Barrels under low roofs, quiet talk, the smell of oak and damp stone.",
          },
          light: {
            exposure: "covered",
            orientation: "n",
            bestWindow: "afternoon",
            note: "The quay faces back across the river to the old town, so the late afternoon lights the far bank in amber while the lodges stay shaded.",
          },
          summary:
            "The riverfront lodges stay open on Sundays through the afternoon, so a tasting of tawny port with the old town across the water fits this hour well.",
          aesthetic: ["oak barrels", "whitewashed walls"],
        },
        dependsOn: ["end", "company"],
      },
      {
        startTime: "17:50",
        durationMinutes: 30,
        place: {
          name: "Jardim do Morro",
          kind: "garden",
          neighborhood: "Vila Nova de Gaia",
          coordinates: {
            lat: 41.1383,
            lng: -8.6091,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "busy",
            texture: "Low talk on the steps, a guitar nearby, cold air coming up from the river.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "sunset",
            note: "The terrace faces west over the river, so the last light of the day falls on the old town and the bridge from here.",
          },
          summary:
            "A terrace at the bridge's end where people gather to watch the sun go down over the river and the old town.",
          aesthetic: ["stone terrace", "iron bridge"],
        },
        dependsOn: ["end"],
      },
      {
        startTime: "18:30",
        durationMinutes: 100,
        place: {
          name: "Francesinha on Rua de Santa Catarina",
          kind: "food",
          neighborhood: "Baixa",
          coordinates: {
            lat: 41.1496,
            lng: -8.6063,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Cutlery on plates, a hum of families, warm air when the door opens.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The street is lit by shop windows and strung lights after dark, so the evening feels warm even in winter.",
          },
          summary:
            "An early dinner of Porto's own sandwich, the francesinha, with a beer or a glass of red, in the hours before the street thins out.",
          aesthetic: ["tiled floors", "warm lighting"],
        },
        dependsOn: ["dinner", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Praça de Carlos Alberto",
            kind: "coffee",
            neighborhood: "Cedofeita",
            coordinates: {
              lat: 41.1473,
              lng: -8.6162,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "A few chairs set out, a fountain, pigeons on the stones.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The small square opens to the sky and gets sun for most of the late morning.",
            },
            summary:
              "A quiet square a few minutes away where mid-morning coffee is slower and the street is nearly empty.",
            aesthetic: ["granite", "tree-lined"],
            reason:
              "The same coffee and pastry hour, in a smaller square rather than a busy shopping street, so it trades the passing crowd for quiet.",
          },
          {
            name: "Coffee on Praça da Batalha",
            kind: "coffee",
            neighborhood: "Batalha",
            coordinates: {
              lat: 41.1463,
              lng: -8.6068,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Tram bells, conversation, chairs scraping on the paving.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The square is wide and open, so the sun fills it from mid-morning.",
            },
            summary:
              "A wider square with more people around the tables, where the morning coffee comes with more noise.",
            aesthetic: ["granite", "open square"],
            reason:
              "Same morning coffee, with more movement and louder talk than the quiet street.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Capela das Almas",
            kind: "sacred",
            neighborhood: "Santa Catarina",
            coordinates: {
              lat: 41.1477,
              lng: -8.6058,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Only the sound of a door and soft steps on stone.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "morning",
              note: "The tiled chapel facade faces the street and is evenly lit in the morning.",
            },
            summary:
              "A small tiled chapel on the street that is still and quiet in the morning, and the blue panels read clearly in the even light.",
            aesthetic: ["azulejo", "granite"],
            reason:
              "It keeps the blue-and-white tile of the church and trades a square for a quieter street front.",
          },
          {
            name: "Rua de Santa Catarina",
            kind: "walk",
            neighborhood: "Santa Catarina",
            coordinates: {
              lat: 41.1491,
              lng: -8.6066,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shop doors, buskers, voices in a steady stream.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The street runs open to the sky and gets steady light through the middle of the day.",
            },
            summary:
              "The main pedestrian street, where the late morning is already busy with people and street music.",
            aesthetic: ["granite", "shopfronts"],
            reason:
              "It keeps you moving on foot nearby and trades the quiet church for a livelier stretch.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Jardim das Virtudes",
            kind: "garden",
            neighborhood: "Miragaia",
            coordinates: {
              lat: 41.1442,
              lng: -8.622,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Wind in the trees, a few voices, the river below.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The terraces face south over the river and hold the sun through the middle of the day.",
            },
            summary:
              "A terraced garden above the river where midday has room to sit and the view runs to the bridge.",
            aesthetic: ["terraces", "stone walls"],
            reason:
              "It shares the river view and the midday sun and trades the busy quay for a quiet terrace.",
          },
          {
            name: "Cais da Ribeira",
            kind: "walk",
            neighborhood: "Ribeira",
            coordinates: {
              lat: 41.1404,
              lng: -8.6153,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Musicians, boat engines, crowds along the water.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The quay is open to the south and fully lit at midday.",
            },
            summary:
              "The riverside quay itself, where midday is at its fullest with street music and people.",
            aesthetic: ["stone quay", "colored facades"],
            reason: "The same riverfront, with more noise and a bigger crowd along the water.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Pastries on Rua de Mouzinho da Silveira",
            kind: "coffee",
            neighborhood: "Ribeira",
            coordinates: {
              lat: 41.1419,
              lng: -8.6124,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Low talk, small cups, a street less crowded than the quay.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The street is straight and narrow, so the midday sun comes down the middle for a short stretch.",
            },
            summary:
              "A quieter street one block back from the water where a light lunch of toasts and pastries is served at this hour.",
            aesthetic: ["granite", "tiled facades"],
            reason:
              "It is the same hour and the same quarter, and trades the quay's full meal for a lighter one on a calmer street.",
          },
          {
            name: "Petiscos on Rua Fonte Taurina",
            kind: "food",
            neighborhood: "Ribeira",
            coordinates: {
              lat: 41.141,
              lng: -8.614,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Plates shared, loud talk, staircases packed with people.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "The steep lane is shaded by tall buildings most of the day.",
            },
            summary:
              "A steep lane of small plates and glasses of wine where lunch is louder and more shared.",
            aesthetic: ["stone steps", "tiled walls"],
            reason:
              "Same quarter and same lunch hour, trading the quayside table for small plates in a busier lane.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Jardim do Palácio de Cristal",
            kind: "garden",
            neighborhood: "Massarelos",
            coordinates: {
              lat: 41.1473,
              lng: -8.6265,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "sparse",
              texture: "Gravel paths, peacocks, a view to the river.",
            },
            light: {
              exposure: "dappled",
              orientation: "s",
              bestWindow: "afternoon",
              note: "Tall trees filter the low winter sun into patches along the paths.",
            },
            summary:
              "Quiet gardens with a river view where the afternoon is slow and the paths are nearly empty.",
            aesthetic: ["gravel paths", "mature trees"],
            reason:
              "It keeps the river view and the afternoon light and trades the bridge's wind and trams for quiet garden paths.",
          },
          {
            name: "Cais de Gaia",
            kind: "walk",
            neighborhood: "Vila Nova de Gaia",
            coordinates: {
              lat: 41.1381,
              lng: -8.6128,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Voices, music, boats and crowds along the quay.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "afternoon",
              note: "The quay faces the old town and picks up the afternoon sun on the far bank.",
            },
            summary:
              "The Gaia waterfront, where the afternoon fills with visitors and music facing the old town.",
            aesthetic: ["stone quay", "wine lodges"],
            reason: "Same view of the old town, trading the bridge for a crowded, louder quay.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Rua de Cima do Muro",
            kind: "walk",
            neighborhood: "Vila Nova de Gaia",
            coordinates: {
              lat: 41.1393,
              lng: -8.6107,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Steps on stone, a gate closing, little else.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "afternoon",
              note: "The upper street looks across to the old town and gets the late sun on the facing hill.",
            },
            summary:
              "A quiet street above the lodges where the afternoon is nearly empty and the view across the river is the draw.",
            aesthetic: ["granite", "stone walls"],
            reason:
              "It keeps the Gaia hillside and the view and trades the tasting rooms for an empty street.",
          },
          {
            name: "Port Tasting on Avenida de Diogo Leite",
            kind: "bar",
            neighborhood: "Vila Nova de Gaia",
            coordinates: {
              lat: 41.1378,
              lng: -8.614,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Glasses clinking, mixed languages, crowds on the terrace.",
            },
            light: {
              exposure: "covered",
              orientation: "n",
              bestWindow: "afternoon",
              note: "Terraces face the river and take the afternoon light on the far bank.",
            },
            summary:
              "Terraces along the quay where the afternoon port is poured by the glass among groups.",
            aesthetic: ["stone", "terraces"],
            reason:
              "Same port and same view, in a busier row of terraces rather than a quiet lodge.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Rua do Infante Dom Henrique",
            kind: "walk",
            neighborhood: "Ribeira",
            coordinates: {
              lat: 41.1417,
              lng: -8.6137,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Quiet stone, the river below, few steps.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The street is open to the west and takes the last light of the day.",
            },
            summary:
              "A calm street by the river where the last light falls on the stones and few people pass.",
            aesthetic: ["granite", "river view"],
            reason:
              "It shares the sunset hour and the river and trades the crowded terrace for an empty street.",
          },
          {
            name: "Miradouro da Vitória",
            kind: "viewpoint",
            neighborhood: "Vitória",
            coordinates: {
              lat: 41.1428,
              lng: -8.6115,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds at the railing, phones raised, talk and laughter.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "sunset",
              note: "The viewpoint faces west over the river and takes the last light of the day.",
            },
            summary:
              "A well-known viewpoint where the crowd gathers for the last light over the river.",
            aesthetic: ["stone railing", "open view"],
            reason:
              "The same sunset view over the river, trading the terrace's room for a crowded rail.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Soup on Rua do Bonjardim",
            kind: "food",
            neighborhood: "Baixa",
            coordinates: {
              lat: 41.1487,
              lng: -8.6062,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Spoons, low talk, steamed windows.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street is lit by windows and lamps after dark.",
            },
            summary:
              "A quieter street of soups and grilled dishes where an early dinner is lighter and slower.",
            aesthetic: ["tiled floors", "warm lighting"],
            reason:
              "It keeps the early dinner and the same quarter and trades the heavy sandwich for a lighter, quieter meal.",
          },
          {
            name: "Wine bars on Rua da Galeria de Paris",
            kind: "bar",
            neighborhood: "Baixa",
            coordinates: {
              lat: 41.147,
              lng: -8.6128,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music, crowded doorways, glasses in hand.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Doorways spill light onto the street and the lane glows after dark.",
            },
            summary:
              "A lane of bars where the early evening is already busy with drinks and small plates.",
            aesthetic: ["neon", "stone"],
            reason:
              "The same quarter and the same evening hour, trading the sit-down dinner for a loud, standing crowd.",
          },
        ],
      },
    ],
  },
};
