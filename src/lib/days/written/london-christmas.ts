import type { WrittenDay } from "./written-day";
import { LONDON_REQUEST } from "./city-days";

/**
 * London's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas-closures rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January
 * (generation 9cd1a6db-6eab-4699-b624-9a4459bfc99c). Kept as written, so the address opens a day
 * the product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const LONDON_CHRISTMAS_DAY: WrittenDay = {
  request: { ...LONDON_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: "early",
      end: "early",
      company: null,
    },
    dek: "A day along the river and around Covent Garden: coffee on Neal Street, a walk by the Thames, a pub lunch in Covent Garden, a slow afternoon in Soho, and dinner and a drink in the lanes by Seven Dials.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Neal Street",
          kind: "coffee",
          neighborhood: "Covent Garden",
          coordinates: {
            lat: 51.5145,
            lng: -0.1247,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Pavement chatter, espresso machines behind open doors, the odd busker.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The street is narrow, so the low winter sun only reaches the upper floors; at street level the light stays soft and even through the morning.",
          },
          summary:
            "Flat whites, cortados and warm pastries are what the street drinks at ten, before the shoppers fill it up. Friends can take a window seat or carry cups around the corner.",
          aesthetic: ["brick facades", "painted shopfronts"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 75,
        place: {
          name: "Victoria Embankment Gardens",
          kind: "garden",
          neighborhood: "Strand",
          coordinates: {
            lat: 51.5088,
            lng: -0.1221,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Gravel paths, bare plane trees, traffic muffled behind the hedges.",
          },
          light: {
            exposure: "dappled",
            orientation: "s",
            bestWindow: "midday",
            note: "With the sun low in winter, the gardens get their longest stretch of direct light around midday, falling through bare branches.",
          },
          summary:
            "A few minutes' walk from Neal Street, the gardens run in a long strip beside the river, open every day. It is the quiet beat before lunch.",
          aesthetic: ["bare trees", "gravel paths"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "12:45",
        durationMinutes: 45,
        place: {
          name: "South Bank Walk",
          kind: "walk",
          neighborhood: "South Bank",
          coordinates: {
            lat: 51.5058,
            lng: -0.1175,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Wide paving, wind off the river, buskers and the click of skateboards.",
          },
          light: {
            exposure: "open",
            orientation: "n",
            bestWindow: "midday",
            note: "The river leaves the sky open, so the pale winter sun shows the whole skyline across the water at midday.",
          },
          summary:
            "Cross Hungerford Bridge on the footbridge and walk the river path east, with St Paul's and the Embankment across the water. At lunchtime the path is full of people and the view is at its widest.",
          aesthetic: ["river views", "steel and concrete"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:45",
        durationMinutes: 75,
        place: {
          name: "Pub Lunch around Covent Garden",
          kind: "food",
          neighborhood: "Covent Garden",
          coordinates: {
            lat: 51.5128,
            lng: -0.1226,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Clinking glasses, low talk, warm air each time a door opens.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Lunch is indoors at lamp level, so the hour of the day hardly changes the light.",
          },
          summary:
            "Pies, roast dinners and pints are what the streets around the piazza serve at lunch. The pubs stay open through the holidays and fill up from about one.",
          aesthetic: ["dark wood", "etched glass"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:30",
        durationMinutes: 90,
        place: {
          name: "Soho Streets",
          kind: "walk",
          neighborhood: "Soho",
          coordinates: {
            lat: 51.5136,
            lng: -0.1319,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "steady",
            texture: "Narrow pavements, shop signs, the smell of coffee and frying onions.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The terraces and narrow streets block the low sun, so lights come on early in the shopfronts and the street takes on a warm glow in the afternoon.",
          },
          summary:
            "Walk up Greek Street and Frith Street and loop through Soho Square. Late afternoon is when the lights come on and the pavement tables fill.",
          aesthetic: ["terrace houses", "neon signs"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:30",
        durationMinutes: 105,
        place: {
          name: "Pasta near Seven Dials",
          kind: "food",
          neighborhood: "Seven Dials",
          coordinates: {
            lat: 51.5137,
            lng: -0.1273,
          },
          sensory: {
            energy: "social",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Cutlery, shared plates, laughter carrying out onto the street.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the lanes around the junction are lit by shop windows and strings of lights.",
          },
          summary:
            "Dinner at half past five is early, so the tables around the junction are easy to get. Pasta, grilled meat and wine are the staples, and the lanes keep their lights on through the holidays.",
          aesthetic: ["warm lamps", "exposed brick"],
        },
        dependsOn: ["dinner"],
      },
      {
        startTime: "19:30",
        durationMinutes: 90,
        place: {
          name: "Beer along Monmouth Street",
          kind: "bar",
          neighborhood: "Seven Dials",
          coordinates: {
            lat: 51.5143,
            lng: -0.1263,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Pub doors propped open, clinking glasses, voices overlapping.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "At this hour the street is lit by lamps and shop windows.",
          },
          summary:
            "Pints of bitter and mulled wine are what these pubs pour in the evening. It's the end of the day, and a short walk from where you ate.",
          aesthetic: ["dark wood", "brass"],
        },
        dependsOn: ["end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee on Shorts Gardens",
            kind: "coffee",
            neighborhood: "Seven Dials",
            coordinates: {
              lat: 51.5143,
              lng: -0.1243,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Quiet pavement, a few people with takeaway cups.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "A short side street, so the light stays soft and even through the morning.",
            },
            summary: "Flat whites and pastries on a quieter street a few doors from Neal Street.",
            aesthetic: ["brick facades"],
            reason: "Same coffee and pastries, a few doors off the main street, so quieter at ten.",
          },
          {
            name: "Coffee around Covent Garden Piazza",
            kind: "coffee",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5117,
              lng: -0.1226,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Street performers, crowds and echoing voices in the open piazza.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The piazza is open to the sky, so the morning light is wide and even.",
            },
            summary:
              "Coffee and pastries around the piazza, where the morning crowd gathers early.",
            aesthetic: ["stone paving"],
            reason: "Same coffee and pastries, but out in the busy piazza with the crowds.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "St Martin-in-the-Fields",
            kind: "sacred",
            neighborhood: "Trafalgar Square",
            coordinates: {
              lat: 51.509,
              lng: -0.1263,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Echoing stone, footsteps, a choir or organ at times.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "midday",
              note: "The tall windows give an even light inside around midday.",
            },
            summary:
              "A church on the corner of Trafalgar Square that stays open through the holidays. A quiet room off the street.",
            aesthetic: ["pale stone"],
            reason:
              "Both are quiet pauses before lunch; this one trades the river and trees for stone and stillness.",
          },
          {
            name: "Trafalgar Square",
            kind: "walk",
            neighborhood: "Trafalgar Square",
            coordinates: {
              lat: 51.508,
              lng: -0.1281,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds, pigeons, buskers and traffic all around.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The square is wide open to the sky, so midday sun lights the fountains and stone.",
            },
            summary:
              "A wide open square with its fountains and lions, open every day. Busy around midday.",
            aesthetic: ["stone", "bronze"],
            reason:
              "Both are open outdoor stops before lunch; this one trades the quiet gardens for crowds and noise.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Victoria Embankment",
            kind: "walk",
            neighborhood: "Strand",
            coordinates: {
              lat: 51.5086,
              lng: -0.1215,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture:
                "Wide pavement beside the river wall, traffic on one side and water on the other.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The river wall faces south, so the pale winter sun lights the path at midday.",
            },
            summary: "The same river, walked on the north bank. Quieter than the South Bank.",
            aesthetic: ["river wall", "lamp posts"],
            reason:
              "Same river and skyline, from the quieter north bank, trading the crowds for calm.",
          },
          {
            name: "Southbank Centre Riverside",
            kind: "walk",
            neighborhood: "South Bank",
            coordinates: {
              lat: 51.5055,
              lng: -0.1165,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds, music from stalls and buskers, skateboards clattering.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "midday",
              note: "Open to the river and sky, so midday light is wide and flat.",
            },
            summary:
              "The busiest stretch of the riverside path, with buskers and the crowds at lunchtime.",
            aesthetic: ["concrete", "steel"],
            reason: "Same river walk, but at the busiest stretch, where the energy is higher.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Lunch on Neal's Yard",
            kind: "food",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5143,
              lng: -0.1263,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Painted walls, a small courtyard, people eating on benches.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "A small open courtyard, so the midday light reaches down between the buildings.",
            },
            summary:
              "Soups, wraps and stews are what the courtyard eats at lunch. Quieter than the pubs.",
            aesthetic: ["painted walls"],
            reason:
              "Same lunch hour and area, but a small courtyard instead of a pub, so a little quieter.",
          },
          {
            name: "Pub Lunch around Seven Dials",
            kind: "food",
            neighborhood: "Seven Dials",
            coordinates: {
              lat: 51.5137,
              lng: -0.1273,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowded rooms, loud talk, trays of pints.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Indoors at lamp level, so the hour does not change the light.",
            },
            summary: "Pubs around the junction serve pies and roasts to a full house at lunch.",
            aesthetic: ["dark wood"],
            reason: "Same pub lunch, a few streets on, in the busiest rooms.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Soho Square",
            kind: "garden",
            neighborhood: "Soho",
            coordinates: {
              lat: 51.5156,
              lng: -0.1322,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Benches, bare trees and a small central lawn.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low afternoon sun comes through the bare trees onto the paths.",
            },
            summary:
              "A small green square in the middle of Soho, open every day. A bench to sit on.",
            aesthetic: ["bare trees", "benches"],
            reason:
              "Same Soho streets at the same hour, but a green square with benches instead of the street.",
          },
          {
            name: "Old Compton Street",
            kind: "walk",
            neighborhood: "Soho",
            coordinates: {
              lat: 51.513,
              lng: -0.1313,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Pavement tables, music from doorways, crowds spilling into the road.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Lights and signs take over from the daylight as the afternoon goes.",
            },
            summary: "Soho's main street at its busiest, with the pavement tables and bars full.",
            aesthetic: ["neon signs"],
            reason: "Same neighbourhood, but the busiest street, trading calm for crowds.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Dinner around Neal's Yard",
            kind: "food",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5143,
              lng: -0.1263,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "A small courtyard with low talk and warm light.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the courtyard is lit by shop windows and string lights.",
            },
            summary: "A smaller, quieter place to eat, a short walk from the junction.",
            aesthetic: ["painted walls"],
            reason: "Same early dinner, in a quieter courtyard than the pasta rooms.",
          },
          {
            name: "Dinner on Upper St Martin's Lane",
            kind: "food",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.513,
              lng: -0.1275,
            },
            sensory: {
              energy: "lively",
              acoustic: "loud",
              crowd: "packed",
              texture: "Full dining rooms, loud talk and waiters moving quickly.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Inside, the rooms are lit by lamps at this hour.",
            },
            summary: "Busy dining rooms where groups share large plates.",
            aesthetic: ["warm lamps"],
            reason: "Same early dinner, in busier rooms, trading a calm table for a louder one.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Wine on Earlham Street",
            kind: "bar",
            neighborhood: "Seven Dials",
            coordinates: {
              lat: 51.5142,
              lng: -0.1275,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Low talk and glasses on small tables.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamps and candles light the rooms after dark.",
            },
            summary:
              "Wine bars on the street where you can sit and talk. A quieter way to end the day.",
            aesthetic: ["candlelight"],
            reason: "Same area and hour, wine in a quieter room instead of pints in a loud pub.",
          },
          {
            name: "Drinks around Leicester Square",
            kind: "bar",
            neighborhood: "Leicester Square",
            coordinates: {
              lat: 51.5103,
              lng: -0.1282,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds, music from doorways and groups on the pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the square is lit by signs and screens.",
            },
            summary: "A louder evening, with bars and crowds around the square.",
            aesthetic: ["neon signs"],
            reason: "Same evening drinks, a few streets south, in much louder crowds.",
          },
        ],
      },
    ],
  },
};
