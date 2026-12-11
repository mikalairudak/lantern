import type { WrittenDay } from "./written-day";
import { PARIS_REQUEST } from "./city-days";

/**
 * Paris's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * 9f1d6825-da80-4ad0-a088-425d74714333). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const PARIS_CHRISTMAS_DAY: WrittenDay = {
  request: { ...PARIS_REQUEST, date: "2026-12-20" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "early",
      company: null,
    },
    dek: "A slow start with coffee and pastries around Saint-Germain-des-Prés, a long stroll through the Luxembourg Garden and the Latin Quarter, a late afternoon on the Seine bridges and Île de la Cité as the lights come on, and an early dinner in a quiet corner of the Left Bank.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Rue de Buci",
          kind: "coffee",
          neighborhood: "Saint-Germain-des-Prés",
          coordinates: {
            lat: 48.8537,
            lng: 2.3385,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Cups on saucers, a market stall being set up, low talk at the pavement tables.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The narrow street gets slanting low sun for a while mid-morning, then falls back into shade.",
          },
          summary:
            "Mid-morning is when the street's cafés settle into coffee, croissants and tartines, after the early commuter rush and before the lunch crowd.",
          aesthetic: ["zinc counters", "wicker chairs"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 120,
        place: {
          name: "Jardin du Luxembourg",
          kind: "garden",
          neighborhood: "6th arrondissement",
          coordinates: {
            lat: 48.8462,
            lng: 2.3371,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "steady",
            texture: "Gravel crunching, bare chestnut branches, the odd child at the pond.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "In winter the sun stays low, so the long gravel avenues are lit from the side and the bare trees throw long shadows across the lawns.",
          },
          summary:
            "The park is open every day, and late morning is the best time to walk the gravel paths in winter sun, with the pond and the palace facade on the way.",
          aesthetic: ["gravel allées", "stone balustrades"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:30",
        durationMinutes: 90,
        place: {
          name: "Brasserie lunch on Rue Mouffetard",
          kind: "food",
          neighborhood: "Latin Quarter",
          coordinates: {
            lat: 48.8431,
            lng: 2.3496,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Cobbles underfoot, plates clinking, waiters calling orders over the pavement tables.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The street is narrow and slopes, so the sun only reaches the pavement tables for a short stretch around midday.",
          },
          summary:
            "Lunchtime is when the street's brasseries and bistros are fully open, serving steak frites, onion soup and the plat du jour at a relaxed pace.",
          aesthetic: ["cobblestones", "painted shopfronts"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "15:15",
        durationMinutes: 75,
        place: {
          name: "Pont des Arts and the Quais",
          kind: "walk",
          neighborhood: "1st and 6th arrondissements",
          coordinates: {
            lat: 48.8583,
            lng: 2.3375,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "River wind, footsteps on timber planks, a barge horn now and then.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "afternoon",
            note: "The low afternoon sun lights the Louvre facade across the river while the water goes from pale to gold.",
          },
          summary:
            "Mid-afternoon is when the bridge is quieter, and the sun sits low enough to light the river banks before the evening lights come on.",
          aesthetic: ["timber planks", "limestone quays"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "16:45",
        durationMinutes: 75,
        place: {
          name: "Ile de la Cite and Notre-Dame",
          kind: "walk",
          neighborhood: "4th arrondissement",
          coordinates: {
            lat: 48.853,
            lng: 2.3499,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "busy",
            texture:
              "Quiet voices on the forecourt, bells, wind off the river at the tip of the island.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "sunset",
            note: "As the day fades the stone goes from honey to grey and the street lamps and bridge lights come on one by one.",
          },
          summary:
            "Late afternoon in winter is when the island's stone turns warm in the last light, and the lamps along the quays start to glow.",
          aesthetic: ["pale limestone", "river quays"],
        },
        dependsOn: ["travel", "end"],
      },
      {
        startTime: "18:15",
        durationMinutes: 90,
        place: {
          name: "Bistro dinner on Rue de Seine",
          kind: "food",
          neighborhood: "Saint-Germain-des-Prés",
          coordinates: {
            lat: 48.8548,
            lng: 2.3366,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Low lamplight, cutlery, a few tables of couples, the street quiet outside.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Indoors the light is warm and low from wall lamps, the same at any hour of the evening.",
          },
          summary:
            "An early evening table on a street of galleries and small bistros: duck confit, steak tartare or fish of the day, with the dining room still calm before the later crowd.",
          aesthetic: ["dark wood", "brass lamps"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Jardin du Luxembourg Gate Coffee",
            kind: "coffee",
            neighborhood: "Saint-Germain-des-Prés",
            coordinates: {
              lat: 48.8517,
              lng: 2.3347,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Soft chatter, a quiet side street, paper rustling.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "Sun reaches the street for a short window mid-morning before shade returns.",
            },
            summary:
              "Quiet side streets near the park with a mid-morning coffee and a pastry, away from the main boulevard.",
            aesthetic: ["quiet streets", "stone facades"],
            reason:
              "Keeps the morning coffee and pastry in Saint-Germain, but on a quieter side street with fewer people.",
          },
          {
            name: "Cafe on Boulevard Saint-Germain",
            kind: "coffee",
            neighborhood: "Saint-Germain-des-Prés",
            coordinates: {
              lat: 48.8541,
              lng: 2.3338,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Terrace heaters humming, a steady stream of people, traffic noise.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "morning",
              note: "The wide boulevard gets steady daylight all morning.",
            },
            summary:
              "The big boulevard is busy by mid-morning, with terraces serving coffee, hot chocolate and pastries to a steady crowd.",
            aesthetic: ["wide boulevard", "terrace heaters"],
            reason:
              "Same coffee and pastries in the same quarter, but on the main boulevard with more people and noise.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Jardin des Plantes",
            kind: "garden",
            neighborhood: "5th arrondissement",
            coordinates: {
              lat: 48.844,
              lng: 2.3594,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Bare beds, gravel paths, a few people on benches.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "Low winter sun lights the long central alley for most of the early afternoon.",
            },
            summary:
              "A quieter park with long straight paths and fewer visitors in winter, on the way to the Latin Quarter.",
            aesthetic: ["gravel paths", "bare plane trees"],
            reason:
              "Still a big open garden on a winter walk, but quieter and emptier than the Luxembourg Garden.",
          },
          {
            name: "Place Saint-Sulpice",
            kind: "walk",
            neighborhood: "6th arrondissement",
            coordinates: {
              lat: 48.851,
              lng: 2.3347,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Fountain water, footsteps on paving, church doors opening and closing.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The square is wide and open, so midday sun reaches the paving and the church towers.",
            },
            summary:
              "A broad square beside a big church, open every day, with a fountain in the middle and a steady stream of people crossing it.",
            aesthetic: ["stone square", "carved fountain"],
            reason:
              "Still a walk in open air near the garden, but a paved square with more people instead of a park.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Place de la Contrescarpe",
            kind: "food",
            neighborhood: "Latin Quarter",
            coordinates: {
              lat: 48.8451,
              lng: 2.3517,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Voices overlapping, terrace heaters, plates clattering.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The little square gets direct sun for a short spell around midday.",
            },
            summary:
              "A small round square at the top of the market street, with crowded terraces serving crepes, onion soup and glasses of wine at lunch.",
            aesthetic: ["terrace heaters", "small square"],
            reason:
              "Same quarter and same lunch food, but a tighter, louder square with a packed terrace crowd.",
          },
          {
            name: "Rue Cardinal Lemoine",
            kind: "food",
            neighborhood: "Latin Quarter",
            coordinates: {
              lat: 48.8466,
              lng: 2.351,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A few footsteps, a quiet street, a door opening to a warm dining room.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Inside, the light is the same through the afternoon: soft, from lamps and a window.",
            },
            summary:
              "A calm stretch of small restaurants a short walk from the market street, serving the plat du jour to a quiet lunch crowd.",
            aesthetic: ["plain facades", "quiet street"],
            reason:
              "Same lunch of bistro dishes nearby, but on a quiet street with a calmer room and fewer people.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Square du Vert-Galant",
            kind: "garden",
            neighborhood: "Ile de la Cite",
            coordinates: {
              lat: 48.8571,
              lng: 2.3414,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Water lapping on stone, wind in the trees, few other people.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "sunset",
              note: "At the western tip of the island the last light falls straight down the river.",
            },
            summary:
              "A small green point at the western end of the island, down by the water, quiet in winter and good for watching the light on the river.",
            aesthetic: ["river stone", "bare willows"],
            reason:
              "Still the river and the same stretch of the Seine, but a quiet green point at the water's edge instead of a bridge.",
          },
          {
            name: "Pont Neuf",
            kind: "walk",
            neighborhood: "1st arrondissement",
            coordinates: {
              lat: 48.8571,
              lng: 2.3414,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Traffic on the carriageway, voices, wind off the river.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "afternoon",
              note: "The long bridge is open to the sky, so the low sun lights it from end to end.",
            },
            summary:
              "The longest bridge in the centre is open every day and busy with people crossing between the banks all afternoon.",
            aesthetic: ["stone arches", "carved faces"],
            reason:
              "Still a crossing over the same river, but a busier bridge with traffic and more people.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Place Dauphine",
            kind: "walk",
            neighborhood: "1st arrondissement",
            coordinates: {
              lat: 48.8567,
              lng: 2.3425,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Gravel underfoot, bare trees, a few people on the benches.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The low sun comes through the bare trees and lights the brick facades on one side.",
            },
            summary:
              "A triangular square at the end of the island, quiet and tree-lined, a few steps from the river.",
            aesthetic: ["red brick", "bare trees"],
            reason:
              "Same island and the same hour, but a small quiet square away from the main forecourt.",
          },
          {
            name: "Quai de Montebello",
            kind: "walk",
            neighborhood: "5th arrondissement",
            coordinates: {
              lat: 48.8528,
              lng: 2.3469,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Booksellers' green boxes, voices, the river at your elbow.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "afternoon",
              note: "Across the river the island facades catch the low light while the quay stays in soft shade.",
            },
            summary:
              "The riverside quay faces the island and the cathedral, with open green stalls and plenty of other walkers in the afternoon.",
            aesthetic: ["green stalls", "stone parapet"],
            reason:
              "Same view of the island and the river, but from the busier quay on the Left Bank.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Rue Jacob",
            kind: "food",
            neighborhood: "Saint-Germain-des-Prés",
            coordinates: {
              lat: 48.8559,
              lng: 2.3366,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A few tables, soft lamps, quiet talk, the street empty outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Indoors the lamplight is warm and even all evening.",
            },
            summary:
              "A quiet street of small restaurants where an early table means a calm dining room and a slow meal.",
            aesthetic: ["dark wood", "soft lamps"],
            reason:
              "Same bistro dinner in the same quarter, but on a quieter street with fewer people at the next table.",
          },
          {
            name: "Rue de Buci",
            kind: "food",
            neighborhood: "Saint-Germain-des-Prés",
            coordinates: {
              lat: 48.8537,
              lng: 2.3385,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Terrace heaters, voices, plates, a street full of people.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the street is lit by shopfronts and terrace heaters.",
            },
            summary:
              "The street's brasseries are full by early evening, with steak frites, oysters and glasses of wine on the pavement.",
            aesthetic: ["terrace heaters", "brasserie signs"],
            reason:
              "Same quarter and the same kind of French dinner, but a louder, busier street with more life.",
          },
        ],
      },
    ],
  },
};
