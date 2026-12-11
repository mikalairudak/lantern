import type { WrittenDay } from "./written-day";
import { NAFPLIO_START_REQUEST } from "./quick-starts";

/**
 * Nafplio's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6 January
 * (generation e414c399-9548-4cb7-85c1-5ac5336acede). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const NAFPLIO_CHRISTMAS_DAY: WrittenDay = {
  request: { ...NAFPLIO_START_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "evening",
      company: "partner",
    },
    dek: "A slow Nafplio day that starts with coffee under the Syntagma plane trees, climbs the Palamidi steps while the bay is clear, then drops to the harbour promenade and a quiet church before an early fish dinner in the old town.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 50,
        place: {
          name: "Coffee on Syntagma Square",
          kind: "coffee",
          neighborhood: "Old Town",
          coordinates: {
            lat: 37.5679,
            lng: 22.8043,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Chairs scraping on stone, a spoon in a cup, pigeons crossing the paving.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The square is open to the sky, so mid-morning sun reaches the tables and warms the stone within the hour.",
          },
          summary:
            "Mid-morning is when the square's cafés fill slowly with locals, and a Greek coffee or a frappé comes with no hurry to leave.",
          aesthetic: ["neoclassical facades", "pale stone paving"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:00",
        durationMinutes: 120,
        place: {
          name: "Palamidi Fortress",
          kind: "architecture",
          neighborhood: "Palamidi",
          coordinates: {
            lat: 37.5648,
            lng: 22.8101,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Wind along the ramparts, boots on worn stone, gulls far below.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The walls stand high above the bay with nothing to shade them, so at midday the whole gulf is lit and the view is clearest.",
          },
          summary:
            "The fortress is open every day and the climb up the steps is quietest before the afternoon. Wear shoes with grip, since the stone is slick after rain.",
          aesthetic: ["weathered limestone", "stone ramparts"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:30",
        durationMinutes: 90,
        place: {
          name: "Souvlaki on Staikopoulou",
          kind: "food",
          neighborhood: "Old Town",
          coordinates: {
            lat: 37.5671,
            lng: 22.8059,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Grill smoke, paper wrappers, low talk from the tables spilling onto the lane.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "none",
            note: "The narrow lane is shaded by balconies, so the light stays soft and even through the afternoon.",
          },
          summary:
            "Early afternoon is lunchtime in the old town, and this lane serves grilled pork and chicken wrapped in pita or plated with fries.",
          aesthetic: ["painted shutters", "worn cobbles"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "15:30",
        durationMinutes: 60,
        place: {
          name: "Church of Agios Spyridon",
          kind: "sacred",
          neighborhood: "Old Town",
          coordinates: {
            lat: 37.5666,
            lng: 22.8048,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "empty",
            texture: "Candle wax, a door that creaks, steps echoing on the stone floor.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Light comes through a few small windows and candles, so the room looks the same at any hour of the afternoon.",
          },
          summary:
            "A small church just off Syntagma that is usually open in the afternoon and stays quiet, a pause between the climb and the harbour.",
          aesthetic: ["dark timber", "candle-lit icons"],
        },
        dependsOn: [],
      },
      {
        startTime: "16:45",
        durationMinutes: 75,
        place: {
          name: "Arvanitia Promenade",
          kind: "walk",
          neighborhood: "Arvanitia",
          coordinates: {
            lat: 37.5612,
            lng: 22.8091,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Waves on rock, a few walkers, pine needles underfoot.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "afternoon",
            note: "The path hugs the headland under the fortress, so late afternoon sun slants low across the water and turns the rock gold.",
          },
          summary:
            "The path around the base of the Palamidi rock runs along the sea, flat and easy, and the low afternoon sun lights the water on your left.",
          aesthetic: ["pine and rock", "sea-polished stone"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "18:15",
        durationMinutes: 75,
        place: {
          name: "Seafood by the Old Harbour",
          kind: "food",
          neighborhood: "Old Harbour",
          coordinates: {
            lat: 37.5683,
            lng: 22.8037,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Cutlery on plates, harbour water slapping the quay, warm talk from indoor tables.",
          },
          light: {
            exposure: "covered",
            orientation: "n",
            bestWindow: "after-dark",
            note: "The quay faces the bay, so as the sky darkens the harbour lamps and the lit rock above take over from daylight.",
          },
          summary:
            "The harbour is where Nafplio eats grilled fish, fried calamari and horta with lemon, and an early table here means a quiet room.",
          aesthetic: ["stone quay", "painted fishing boats"],
        },
        dependsOn: ["dinner", "end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee on Plapouta",
            kind: "coffee",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5668,
              lng: 22.803,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "A cat on a step, a shutter opening, little else.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "morning",
              note: "The stepped lane lets in thin morning sun between the houses, so the light changes with each flight of steps.",
            },
            summary:
              "A few quiet cafés line the steps above the old town, where coffee comes in small cups and the lane stays still.",
            aesthetic: ["stone steps", "whitewashed walls"],
            reason:
              "The same morning coffee in the old town, traded from the open square for a quiet stepped lane.",
          },
          {
            name: "Coffee on Vasileos Konstantinou",
            kind: "coffee",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5687,
              lng: 22.8056,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Espresso machines hissing, scooters passing, people calling across tables.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "morning",
              note: "The wide street is open to the sky, so sun falls on the tables from mid-morning.",
            },
            summary:
              "The main street's cafés are busy by mid-morning with locals meeting for coffee and pastries.",
            aesthetic: ["neoclassical facades", "pale stone"],
            reason: "The same coffee hour, traded the quiet square for the busiest street in town.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Akronafplia",
            kind: "walk",
            neighborhood: "Akronafplia",
            coordinates: {
              lat: 37.5661,
              lng: 22.803,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Wind on old walls, gravel, almost no one.",
            },
            light: {
              exposure: "open",
              orientation: "e",
              bestWindow: "morning",
              note: "The ridge is open on three sides, so morning sun reaches the walls early and stays on the path.",
            },
            summary:
              "The old fortified hill above the town has a short path along its walls and a quieter view over the harbour.",
            aesthetic: ["old walls", "gravel paths"],
            reason:
              "The same hilltop view of the bay, traded the long stair climb for a short flat path.",
          },
          {
            name: "Bourtzi Boat Trip from the Harbour",
            kind: "walk",
            neighborhood: "Old Harbour",
            coordinates: {
              lat: 37.5679,
              lng: 22.8025,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Engine hum, wind on the water, a few passengers.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "Out on the water there is no shade, so midday light is clear and sharp on the sea.",
            },
            summary:
              "Small boats cross to the island castle in the bay, and the ride gives the old town its best view from the water.",
            aesthetic: ["sea and stone", "small boats"],
            reason:
              "The same view of the old town and bay, traded the steep climb for a short boat ride at the harbour.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Meze on Papanikolaou",
            kind: "food",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5665,
              lng: 22.8055,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Low talk, a kettle, plates set down gently.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Narrow and shaded, so the light stays soft until late afternoon.",
            },
            summary:
              "Quiet tavernas on this lane serve small plates of cheese pie, grilled halloumi and tzatziki through the afternoon.",
            aesthetic: ["stone walls", "wooden chairs"],
            reason: "The same old-town lunch, traded the grill counters for slower shared plates.",
          },
          {
            name: "Gyros on Amalias",
            kind: "food",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5675,
              lng: 22.8072,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Traffic, shouted orders, paper bags.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "midday",
              note: "The street is open to the sky, so midday sun lands directly on the pavement.",
            },
            summary:
              "The main avenue's gyros shops are busy at lunchtime with locals and day-trippers eating standing up.",
            aesthetic: ["street signs", "painted tiles"],
            reason: "The same quick grilled lunch, traded the quiet lane for the busy avenue.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Church of Agios Nikolaos",
            kind: "sacred",
            neighborhood: "Old Harbour",
            coordinates: {
              lat: 37.5688,
              lng: 22.8035,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Stone floor, sea air from the door, one candle.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The light comes from a few small windows, so the room barely changes through the afternoon.",
            },
            summary:
              "A small harbour church, quieter than the town's larger ones, where a short visit fits easily between meals.",
            aesthetic: ["plain stone", "wooden pews"],
            reason:
              "The same quiet afternoon stop, traded the old-town lane for a church at the water.",
          },
          {
            name: "Philhellenes Square",
            kind: "walk",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5674,
              lng: 22.8044,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Footsteps on paving, soft talk, a bench in the sun.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The square is open to the sky, so afternoon sun reaches the paving and the benches stay warm.",
            },
            summary:
              "A broad paved square beside Syntagma where locals stroll and sit in the afternoon, with more life than a church.",
            aesthetic: ["pale stone paving", "neoclassical facades"],
            reason:
              "The same slow afternoon, traded the silent church for a square with people in it.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Plateia Kapodistriou Garden",
            kind: "garden",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.569,
              lng: 22.8051,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Bare branches, gravel, a bench with no one on it.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Tree cover filters the afternoon sun into patches on the paths.",
            },
            summary:
              "A small green square with benches, quieter than the sea path and only a few minutes from the old town.",
            aesthetic: ["bare trees", "gravel paths"],
            reason:
              "The same slow walk in afternoon light, traded the sea for shaded gravel paths.",
          },
          {
            name: "Coffee on Bouboulinas Promenade",
            kind: "coffee",
            neighborhood: "Old Harbour",
            coordinates: {
              lat: 37.5686,
              lng: 22.8018,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Chatter, cups on saucers, strollers passing.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "afternoon",
              note: "The seafront is open to the sun, so tables get direct light through late afternoon.",
            },
            summary:
              "The seafront promenade fills with strollers and cafés in the late afternoon, with hot chocolate and Greek sweets on the tables.",
            aesthetic: ["sea wall", "painted boats"],
            reason:
              "The same sea at the same hour, traded the quiet path for the busiest stretch of the promenade.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Mezedes on Kotsonopoulou",
            kind: "food",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.5672,
              lng: 22.8042,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Low lamps, quiet talk, a fork on a plate.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamp light fills the small rooms, so the evening feels the same from first seating to last.",
            },
            summary:
              "A quiet lane of small tavernas serves mezedes of fried zucchini, grilled sausage and local cheese in the early evening.",
            aesthetic: ["stone walls", "lamp light"],
            reason:
              "The same early old-town dinner, traded the harbour fish for small plates in a quieter room.",
          },
          {
            name: "Bars on Staikopoulou",
            kind: "bar",
            neighborhood: "Old Town",
            coordinates: {
              lat: 37.567,
              lng: 22.806,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Music, glasses clinking, voices carrying down the lane.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Strings of lights over the lane do most of the work once the sky is dark.",
            },
            summary:
              "By early evening the bars on this lane start to fill, with beer and ouzo on small tables outside.",
            aesthetic: ["string lights", "painted shutters"],
            reason:
              "The same old-town evening, traded the seated meal for drinks on a livelier lane.",
          },
        ],
      },
    ],
  },
};
