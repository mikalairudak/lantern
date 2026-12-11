import type { WrittenDay } from "./written-day";
import { NAFPLIO_START_REQUEST } from "./quick-starts";

/**
 * Nafplio's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas-closures rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6
 * January (generation 962e7e12-88ab-46d3-8667-8453ab5238c8). Kept as written, so the start opens a
 * day the product really wrote, slips and all; the normalizer repairs what it repairs for any live
 * day.
 */
export const NAFPLIO_CHRISTMAS_DAY: WrittenDay = {
  request: { ...NAFPLIO_START_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "evening",
      company: "alone",
    },
    dek: "A slow, quiet day in Nafplio's old town: coffee on Syntagma Square mid-morning, the Arvanitia promenade around the rock, the old churches and lanes in the afternoon, an early plate of Greek meze near the port, and a last look at the water before home by eight.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Syntagma Square",
          kind: "coffee",
          neighborhood: "Palio Nafplio",
          coordinates: {
            lat: 37.5673,
            lng: 22.8055,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture:
              "Paving stones, a few chairs scraping, pigeons crossing the square, slow talk.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The square is open to the sky, so the sun reaches the tables early and the facades along the sides stay in soft shade a little longer.",
          },
          summary:
            "A Greek coffee or a freddo and something sweet, taken slowly at a square table. At ten the square is still quiet, before the weekend walkers arrive.",
          aesthetic: ["neoclassical facades", "worn marble", "painted shutters"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 90,
        place: {
          name: "Arvanitia Promenade",
          kind: "walk",
          neighborhood: "Arvanitia",
          coordinates: {
            lat: 37.5648,
            lng: 22.8072,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Waves against the rocks, gravel and stone underfoot, the odd walker passing.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "The path runs along the foot of the rock facing the bay, so late morning the sun sits on the water and the cliff on your side stays in shade.",
          },
          summary:
            "A path at the foot of the rock with the sea on one side and the cliff on the other, mostly flat. It is the quietest stretch of walking in town, and the late-morning sun on the bay makes it the best hour for it.",
          aesthetic: ["limestone cliff", "sea stone", "pine"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:30",
        durationMinutes: 75,
        place: {
          name: "Meze along Staikopoulou",
          kind: "food",
          neighborhood: "Palio Nafplio",
          coordinates: {
            lat: 37.5668,
            lng: 22.8037,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Cutlery and low talk, a street lined with tables, pavement dry underfoot.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "midday",
            note: "Awnings and narrow facades keep most of the street in shade at lunchtime, with a strip of sun in the middle.",
          },
          summary:
            "Lunch here is small plates: tzatziki, grilled octopus, fried cheese, greens with lemon, shared from the middle of the table. Lunch runs from about one, the afternoon lull comes after, which suits a solo table.",
          aesthetic: ["painted shutters", "stone paving", "bougainvillea"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:15",
        durationMinutes: 75,
        place: {
          name: "Agios Spyridon Church",
          kind: "sacred",
          neighborhood: "Palio Nafplio",
          coordinates: {
            lat: 37.5679,
            lng: 22.8051,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Candle smoke, the shuffle of a few visitors, wooden floor, almost no talk.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "afternoon",
            note: "Light comes in through a few windows and candles, so the inside looks much the same through the afternoon.",
          },
          summary:
            "A small church just off the old town's main square. It is quiet in the middle of the afternoon, between lunch and the evening stroll, and the hour does not change the interior much.",
          aesthetic: ["white stone", "gilded icons", "candle soot"],
        },
        dependsOn: [],
      },
      {
        startTime: "16:45",
        durationMinutes: 60,
        place: {
          name: "Waterfront Promenade by the Port",
          kind: "walk",
          neighborhood: "Limani",
          coordinates: {
            lat: 37.5651,
            lng: 22.8023,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Rope and hull sounds from moored boats, wind on the water, the odd gull.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "sunset",
            note: "The harbour opens to the west, so the low sun lies across the water and the fortress on the island catches it last.",
          },
          summary:
            "A flat stretch along the harbour with the Bourtzi island castle in view. In the last light of the afternoon the water goes still and the walk is at its calmest.",
          aesthetic: ["harbour stone", "painted boats", "iron railings"],
        },
        dependsOn: ["travel", "end"],
      },
      {
        startTime: "18:00",
        durationMinutes: 90,
        place: {
          name: "Grilled Fish by the Port",
          kind: "food",
          neighborhood: "Limani",
          coordinates: {
            lat: 37.5656,
            lng: 22.8029,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Plates set down, the harbour on one side, quiet talk, heat lamps humming.",
          },
          light: {
            exposure: "covered",
            orientation: "w",
            bestWindow: "after-dark",
            note: "After dark the street runs on lamplight and the lit fortress across the water, so the evening here is warmer than the afternoon.",
          },
          summary:
            "An early dinner of grilled sea bream or sardines, bread and a salad, eaten while the harbour is still calm. Eating at six keeps the day within an evening finish.",
          aesthetic: ["stone quay", "string lights", "whitewash"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Tea and Coffee on Vasileos Konstantinou",
            kind: "coffee",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.5668,
              lng: 22.8042,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "A narrow stone street, a spoon in a glass, almost no traffic.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "The street is narrow and shaded, so the light stays soft all morning.",
            },
            summary: "Coffee and a pastry from a side street with few passers-by.",
            aesthetic: ["stone paving", "painted shutters"],
            reason:
              "Keeps the coffee and the old-town setting, trades the open square for a quieter narrow street.",
          },
          {
            name: "Coffee and Sweets on Amalias",
            kind: "coffee",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.5679,
              lng: 22.8036,
            },
            sensory: {
              energy: "balanced",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Chairs pulled out, saucers, a steady line of walkers.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "A wider street lets the sun in earlier, and the tables fill as it warms.",
            },
            summary: "Coffee and something sweet on the street where the weekend crowd walks.",
            aesthetic: ["neoclassical facades", "marble steps"],
            reason:
              "Keeps the coffee and the morning, trades the quiet for a street that is livelier.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Pefkakia Pine Path",
            kind: "walk",
            neighborhood: "Arvanitia",
            coordinates: {
              lat: 37.5641,
              lng: 22.8089,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Pine needles, wind in the branches, no voices.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "morning",
              note: "Pines filter the light, so it moves through the path in patches through the morning.",
            },
            summary: "A shaded footpath above the water, nearly empty at this hour.",
            aesthetic: ["pine", "gravel", "limestone"],
            reason:
              "Keeps the walk and the sea at your side, trades the open promenade for a quieter, shaded path.",
          },
          {
            name: "Arvanitia Beach Cafe Strip",
            kind: "coffee",
            neighborhood: "Arvanitia",
            coordinates: {
              lat: 37.5645,
              lng: 22.8065,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Cups on tables, quiet talk, waves under it.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The south-facing front takes the midday sun straight off the water.",
            },
            summary: "A stretch of seaside tables where walkers stop for a coffee in the sun.",
            aesthetic: ["sea stone", "metal chairs"],
            reason:
              "Keeps the sea and the hour, trades the quiet path for a seat among other walkers.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Souvlaki on Papanikolaou",
            kind: "food",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.5672,
              lng: 22.8029,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A grill ticking, paper wrappers, a bench by the wall.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "A narrow side street, in shade at midday.",
            },
            summary: "Pork or chicken souvlaki in pita, eaten quickly from a side street.",
            aesthetic: ["whitewash", "stone paving"],
            reason:
              "Keeps the meal and the old town, trades the long table for a quicker, quieter bite.",
          },
          {
            name: "Taverna Tables on Bouboulinas",
            kind: "food",
            neighborhood: "Limani",
            coordinates: {
              lat: 37.5645,
              lng: 22.8041,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Many voices, plates passing, a long street of tables by the water.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The waterside tables get the midday sun from the south.",
            },
            summary: "A seafront run of tavernas serving fish and meze to a full street.",
            aesthetic: ["sea stone", "painted chairs"],
            reason:
              "Keeps the long lunch, trades the quiet old-town street for a seafront with more people.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Panagia Church",
            kind: "sacred",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.5686,
              lng: 22.8047,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "A few candles, stone floor, a creaking door.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The inside holds steady dim light all afternoon.",
            },
            summary: "A small side church, usually empty in the afternoon.",
            aesthetic: ["white stone", "gilded icons"],
            reason:
              "Keeps the quiet church interior, trades the better-known one for a smaller, emptier one.",
          },
          {
            name: "Plapouta Steps",
            kind: "viewpoint",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.5668,
              lng: 22.8064,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Stone steps, walkers' footsteps, wind off the bay.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "afternoon",
              note: "The steps face the bay, so the afternoon sun sits on the water in front.",
            },
            summary: "Steps up the hill with the town and bay opening behind you.",
            aesthetic: ["limestone", "iron railings"],
            reason:
              "Keeps the afternoon and the old town, trades the dim church for open air and a view.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Karathona Beach Path",
            kind: "walk",
            neighborhood: "Karathona",
            coordinates: {
              lat: 37.5588,
              lng: 22.8063,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Waves on shingle, wind, an empty path.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "afternoon",
              note: "The beach faces south over open water, so the low winter sun lies long across it.",
            },
            summary: "A quiet seaside path away from the harbour, almost empty late in the day.",
            aesthetic: ["shingle", "sea grass"],
            reason:
              "Keeps the water and the late light, trades the harbour's boats for a calmer, emptier beach.",
          },
          {
            name: "Cafe Tables on Plateia Trion Navarchon",
            kind: "coffee",
            neighborhood: "Limani",
            coordinates: {
              lat: 37.5655,
              lng: 22.8017,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "A square full of tables, glasses, people greeting each other.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "sunset",
              note: "The square opens west, so the evening sun lands on the tables.",
            },
            summary:
              "A harbour-side square where people sit over coffee or a drink as the light drops.",
            aesthetic: ["stone paving", "painted facades"],
            reason:
              "Keeps the harbour and the hour, trades the quiet walk for a seat among the evening crowd.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Meze on Vasilissis Olgas",
            kind: "food",
            neighborhood: "Palio Nafplio",
            coordinates: {
              lat: 37.566,
              lng: 22.8038,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A small street, cutlery, low voices, lamps.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamplight takes over from the day on a street this narrow.",
            },
            summary: "Small plates on a side street with few tables.",
            aesthetic: ["stone paving", "string lights"],
            reason:
              "Keeps the early dinner and the town, trades the harbour for a quieter side street.",
          },
          {
            name: "Taverna Tables on Bouboulinas",
            kind: "food",
            neighborhood: "Limani",
            coordinates: {
              lat: 37.5645,
              lng: 22.8041,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Many voices, plates passing, a long street of tables by the water.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "after-dark",
              note: "After dark the street runs on lamplight and the lit waterfront.",
            },
            summary: "A seafront run of tavernas serving fish and meze at dinner.",
            aesthetic: ["sea stone", "string lights"],
            reason: "Keeps the harbour dinner, trades the calm table for a fuller, louder street.",
          },
        ],
      },
    ],
  },
};
