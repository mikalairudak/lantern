import type { WrittenDay } from "./written-day";
import { MADRID_START_REQUEST } from "./quick-starts";

/**
 * Madrid's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6 January
 * (generation cc8e8c7f-566d-4428-961f-6043787148ac). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const MADRID_CHRISTMAS_DAY: WrittenDay = {
  request: { ...MADRID_START_REQUEST, date: "2026-12-20" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: "late",
      end: null,
      company: null,
    },
    dek: "A slow Sunday that starts with chocolate and churros near Sol, drifts through the Retiro and the Barrio de las Letras, and settles into a long tapas dinner and a night of bars around La Latina and Huertas.",
    stops: [
      {
        startTime: "10:30",
        durationMinutes: 60,
        place: {
          name: "Chocolate and churros near Puerta del Sol",
          kind: "coffee",
          neighborhood: "Sol",
          coordinates: {
            lat: 40.4168,
            lng: -3.7066,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Plates and cups clinking, families queuing, the smell of frying dough.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "The lanes between Sol and Plaza Mayor stay in shade at this hour, so the counters and their lamps carry the light indoors.",
          },
          summary:
            "Thick hot chocolate and fried churros are the Madrid Sunday-morning order, and by half past ten the lanes around Sol are filling but not yet shoulder to shoulder.",
          aesthetic: ["tiled counters", "warm lamplight"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "11:45",
        durationMinutes: 90,
        place: {
          name: "Plaza Mayor",
          kind: "walk",
          neighborhood: "Sol",
          coordinates: {
            lat: 40.4155,
            lng: -3.7074,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Voices bouncing off the arcades, street musicians, the clink of terrace glasses.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The square is enclosed, so the sun only reaches the cobbles around midday; before that the red facades sit in shade and the arcades stay cool.",
          },
          summary:
            "The arcaded square is open to walk through every day and is the easiest place to feel the holiday season, with the crowd thickest around midday. Walk the arcades on the east side first, where it is quieter.",
          aesthetic: ["red facades", "granite arcades"],
        },
        dependsOn: ["start", "company", "travel"],
      },
      {
        startTime: "13:30",
        durationMinutes: 120,
        place: {
          name: "Vermut and tapas along Cava Baja",
          kind: "food",
          neighborhood: "La Latina",
          coordinates: {
            lat: 40.4122,
            lng: -3.7094,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Standing room at the bars, shouted orders, napkins and olive stones on the floor.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "none",
            note: "The street is narrow, so the sun only drops into it for a short stretch around the middle of the day and the bar interiors do the rest.",
          },
          summary:
            "On a Sunday around two the whole of La Latina is out for vermouth and a run of small plates, and the long street is loudest right now. Order a few plates at each bar rather than sitting down at one.",
          aesthetic: ["dark timber bars", "tiled walls"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "15:45",
        durationMinutes: 120,
        place: {
          name: "Retiro Park",
          kind: "garden",
          neighborhood: "Retiro",
          coordinates: {
            lat: 40.4153,
            lng: -3.6844,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "busy",
            texture:
              "Gravel underfoot, buskers by the lake, bare plane trees and families strolling.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "In winter the sun stays low, so the afternoon light runs long and gold across the lake and through the bare branches.",
          },
          summary:
            "The park is open every day and a long Sunday afternoon walk around the lake is a standard Madrid habit, with rowing boats and musicians along the water. Walk the path on the sunny side of the lake.",
          aesthetic: ["gravel paths", "bare trees"],
        },
        dependsOn: ["start", "company", "travel"],
      },
      {
        startTime: "18:15",
        durationMinutes: 75,
        place: {
          name: "Vermouth and croquetas around Plaza de Santa Ana",
          kind: "bar",
          neighborhood: "Barrio de las Letras",
          coordinates: {
            lat: 40.4146,
            lng: -3.7005,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Terrace heaters humming, croquettes at every table, groups spilling onto the cobbles.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "sunset",
            note: "The square catches the last low sun on its upper facades while the terraces below go to lamplight.",
          },
          summary:
            "By early evening the square's terraces are full of people on a slow Sunday round, with vermouth, beer and fried croquettes on every table. Sit under a heater if the evening is cold.",
          aesthetic: ["terrace heaters", "painted facades"],
        },
        dependsOn: ["company", "dinner"],
      },
      {
        startTime: "20:00",
        durationMinutes: 60,
        place: {
          name: "Plaza de Oriente and Calle Mayor lights",
          kind: "walk",
          neighborhood: "Palacio",
          coordinates: {
            lat: 40.4182,
            lng: -3.7141,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Footsteps on wide paving, a few buskers, the palace lit up behind the statues.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the palace facade is lit and the square stays open and wide, with the street lights of Calle Mayor strung along the way back.",
          },
          summary:
            "A stroll from the open square in front of the Royal Palace back along Calle Mayor is the easy, uncrowded stretch of the evening, with the holiday lights up on the way. Walk it slowly to settle the first round before dinner.",
          aesthetic: ["lit stone", "wide paving"],
        },
        dependsOn: ["travel", "dinner"],
      },
      {
        startTime: "21:15",
        durationMinutes: 135,
        place: {
          name: "Tapas and raciones on Calle de Jesús",
          kind: "food",
          neighborhood: "Barrio de las Letras",
          coordinates: {
            lat: 40.4133,
            lng: -3.6987,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Plates passed over heads, shouted orders, a floor of napkins and olive stones.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The street is lit by bar windows and lamps, warm yellow after dark and cooler between doorways.",
          },
          summary:
            "A late Madrid dinner is built from shared plates, croquetas, tortilla and something grilled, ordered in rounds, and the street is at its busiest once the first sitting has left. Order in rounds, not all at once.",
          aesthetic: ["zinc counters", "warm lamplight"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "23:45",
        durationMinutes: 120,
        place: {
          name: "Late drinks along Calle de Huertas",
          kind: "bar",
          neighborhood: "Barrio de las Letras",
          coordinates: {
            lat: 40.4141,
            lng: -3.6998,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture: "Music from open doors, groups moving between bars, glasses on small tables.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Doorways and string lights light the street after dark, with neon and warm lamps spilling out of the bars.",
          },
          summary:
            "This is the street where the evening turns into a night out, with bars open late and groups moving from door to door until after midnight. Pick the bar with the most room at the counter, and move on when it fills.",
          aesthetic: ["neon signs", "dark timber"],
        },
        dependsOn: ["end", "company", "dinner"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee and pastries on Calle de Alcalá",
            kind: "coffee",
            neighborhood: "Sol",
            coordinates: {
              lat: 40.4182,
              lng: -3.7015,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Cups on saucers, newspapers, a slow Sunday queue at the counter.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "morning",
              note: "Tall windows on the street give a steady, flat morning light that does not change much until noon.",
            },
            summary:
              "A calmer breakfast of coffee and a pastry, away from the churro queues, on a wide street that is a short walk from Sol.",
            aesthetic: ["marble tables", "tall windows"],
            reason:
              "The same slow Sunday breakfast near Sol, trading the fried churros and the queue for coffee and a quieter room.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Plaza de la Villa",
            kind: "walk",
            neighborhood: "Sol",
            coordinates: {
              lat: 40.4154,
              lng: -3.7109,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Footsteps on cobbles, a few visitors, pigeons by the old town hall.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The small square is tucked between old buildings, so the sun only reaches the cobbles around midday.",
            },
            summary:
              "A smaller, quieter square a few streets west, with old stone facades and almost none of the buskers or terraces.",
            aesthetic: ["old stone", "cobbles"],
            reason:
              "The same old-town square walk, trading the arcades and the crowd for a small stone square you mostly have to yourself.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Vermut on Plaza de la Paja",
            kind: "bar",
            neighborhood: "La Latina",
            coordinates: {
              lat: 40.4118,
              lng: -3.7133,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "A few terrace tables, glasses of vermouth, a slope of old paving in the sun.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The square is open to the sun in the middle of the day, so the terraces are warm even in winter.",
            },
            summary:
              "A quieter, sunnier square a short walk from the crowded street, with a vermouth and a plate to share outside.",
            aesthetic: ["sun-warmed stone", "terrace tables"],
            reason:
              "The same Sunday vermouth in La Latina, trading the packed standing bars for a terrace in the sun.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Palacio de Cristal",
            kind: "architecture",
            neighborhood: "Retiro",
            coordinates: {
              lat: 40.4128,
              lng: -3.6812,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Soft footsteps on the floor, glass walls, a still pond outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The glass walls take in the low winter sun in the afternoon, so the light inside is bright and even.",
            },
            summary:
              "The glass pavilion by its pond inside the park, quiet and bright in the afternoon, a short walk from the main lake.",
            aesthetic: ["glass and iron", "still water"],
            reason:
              "The same park and the same afternoon, trading the lake crowds for one quiet glass building by still water.",
          },
          {
            name: "Paseo del Prado",
            kind: "walk",
            neighborhood: "Retiro",
            coordinates: {
              lat: 40.4139,
              lng: -3.6921,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Fountains, traffic hum, strollers under bare trees.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low winter sun comes through the bare branches along the wide avenue in the afternoon.",
            },
            summary:
              "The wide tree-lined avenue along the park's edge, busier and more open than the park paths.",
            aesthetic: ["tree-lined avenue", "stone fountains"],
            reason:
              "The same afternoon on foot beside the park, trading its quiet paths for a busier avenue with more going on.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Wine on Calle del Prado",
            kind: "bar",
            neighborhood: "Barrio de las Letras",
            coordinates: {
              lat: 40.4137,
              lng: -3.6992,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Low talk at small tables, glasses of wine, a quiet side street.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm lamps inside the bars carry the light once the sun has dropped behind the buildings.",
            },
            summary:
              "A quieter side street of small wine bars, one block from the square's terraces, for a glass and a seat.",
            aesthetic: ["small tables", "warm lamps"],
            reason:
              "The same early-evening drink in Las Letras, trading the packed terraces for a seat in a quiet wine bar.",
          },
          {
            name: "Vermouth along Calle de Echegaray",
            kind: "bar",
            neighborhood: "Barrio de las Letras",
            coordinates: {
              lat: 40.415,
              lng: -3.6995,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Standing crowds, shouted orders, music from open doors.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Doorways and string lights light the street after dark.",
            },
            summary:
              "A narrow street where the bars spill onto the pavement by early evening, louder and more crowded than the square.",
            aesthetic: ["neon signs", "standing bars"],
            reason:
              "The same early-evening vermouth a few steps away, trading the seated terraces for standing room and more noise.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Jardines de Sabatini",
            kind: "garden",
            neighborhood: "Palacio",
            coordinates: {
              lat: 40.4222,
              lng: -3.7142,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Clipped hedges, a long pool, quiet footsteps on paving.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the palace wall is lit above the garden and the pool holds the reflection.",
            },
            summary:
              "A formal garden under the palace wall, open in the evening and quiet, a short walk north of the square.",
            aesthetic: ["clipped hedges", "lit stone"],
            reason:
              "The same palace view after dark, trading the open square and the street lights for a hedged garden with a pool.",
          },
          {
            name: "Calle del Arenal",
            kind: "walk",
            neighborhood: "Sol",
            coordinates: {
              lat: 40.4171,
              lng: -3.7085,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shop windows, crowds on foot, buskers at corners.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Street lights and shop windows light the pedestrian street after dark.",
            },
            summary:
              "A busy pedestrian street full of evening crowds and shop lights, a short walk east of the palace.",
            aesthetic: ["shop windows", "street lights"],
            reason:
              "The same evening stroll in the old centre, trading the open square for a livelier street with more crowds and lights.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Tapas on Plaza de Santa Ana",
            kind: "food",
            neighborhood: "Barrio de las Letras",
            coordinates: {
              lat: 40.4146,
              lng: -3.7005,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Terrace tables, heaters, plates of croquetas going by.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Terrace lamps and heaters light the square after dark.",
            },
            summary:
              "A seat on a heated terrace around the square for a slower round of shared plates, less standing than the street.",
            aesthetic: ["terrace heaters", "painted facades"],
            reason:
              "The same late shared-plates dinner a few streets away, trading the packed standing bars for a seated terrace.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Wine on Plaza de Matute",
            kind: "bar",
            neighborhood: "Barrio de las Letras",
            coordinates: {
              lat: 40.4132,
              lng: -3.7021,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Low talk, a few tables on the square, glasses of wine.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamps on the small square light the tables after dark.",
            },
            summary:
              "A small square a short walk west with a few wine bars, quieter than the street for a last glass.",
            aesthetic: ["small square", "warm lamps"],
            reason:
              "The same late drink in Las Letras, trading the loud street for a small square where you can still talk.",
          },
        ],
      },
    ],
  },
};
