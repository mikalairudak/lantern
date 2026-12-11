import type { WrittenDay } from "./written-day";
import { KANAZAWA_START_REQUEST } from "./quick-starts";

/**
 * Kanazawa's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas-closures rule (`EVAL_DAY_RULE`), for the start that offers it, from 6 December to 6
 * January (generation 042419bf-081d-4bb9-86ca-bc4cd1f7c25d). Kept as written, so the start opens a
 * day the product really wrote, slips and all; the normalizer repairs what it repairs for any live
 * day.
 */
export const KANAZAWA_CHRISTMAS_DAY: WrittenDay = {
  request: { ...KANAZAWA_START_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "evening",
      company: null,
    },
    dek: "A calm winter day in central Kanazawa: early gravel paths and moss in Kenroku-en, then the tea quarters of Higashi Chaya, the samurai lanes of Nagamachi, a late-afternoon walk along the Sai River and a quiet early dinner.",
    stops: [
      {
        startTime: "07:30",
        durationMinutes: 90,
        place: {
          name: "Kenroku-en",
          kind: "garden",
          neighborhood: "Kenrokumachi",
          coordinates: {
            lat: 36.5621,
            lng: 136.6628,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Frosty gravel underfoot, drip from the snow ropes, a few early walkers.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "morning",
            note: "Low winter sun comes in sideways through the pines and lights the moss and the pond edges before the paths fill.",
          },
          summary:
            "The garden opens at 07:00 in winter, so at half past seven you walk the pond paths and the ropes holding up the pine branches almost alone.",
          aesthetic: ["moss and pine", "raked gravel", "stone lanterns"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "09:30",
        durationMinutes: 45,
        place: {
          name: "Coffee on Hirosaka Street",
          kind: "coffee",
          neighborhood: "Kenrokumachi",
          coordinates: {
            lat: 36.5636,
            lng: 136.659,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Cups on saucers, the door chime, tram-free quiet outside.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Mostly indoor rooms, so the hour changes little beyond the grey winter daylight at the windows.",
          },
          summary:
            "Kanazawa drinks hand-poured coffee with toast or a sweet bean pastry on the streets running down from the garden at this hour, and the warm rooms are welcome after the cold paths.",
          aesthetic: ["dark timber", "white plaster"],
        },
        dependsOn: [],
      },
      {
        startTime: "10:30",
        durationMinutes: 75,
        place: {
          name: "Nagamachi Samurai District",
          kind: "walk",
          neighborhood: "Nagamachi",
          coordinates: {
            lat: 36.5612,
            lng: 136.6525,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Water running in the narrow canal, footsteps on stone, straw mats on the earthen walls.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The earthen walls take the low sun in a warm band along one side of the lane while the other stays in shade.",
          },
          summary:
            "The lanes of earthen walls and small canals are public streets and are walked mid-morning when the tour groups have not yet arrived.",
          aesthetic: ["earthen walls", "stone paving", "wooden gates"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "12:00",
        durationMinutes: 75,
        place: {
          name: "Seafood bowls near Omicho",
          kind: "food",
          neighborhood: "Omicho",
          coordinates: {
            lat: 36.5718,
            lng: 136.658,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "steady",
            texture: "Counter chatter, rice steam, the door sliding open and shut.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Indoor counters and a covered street, so the lunchtime hour matters more than the weather.",
          },
          summary:
            "Around Omicho the city eats rice bowls with local winter fish, snow crab among them, and lunch is the right hour for a counter seat before the afternoon walk.",
          aesthetic: ["wood counters", "paper lanterns"],
        },
        dependsOn: ["dinner"],
      },
      {
        startTime: "13:45",
        durationMinutes: 90,
        place: {
          name: "Higashi Chaya District",
          kind: "walk",
          neighborhood: "Higashiyama",
          coordinates: {
            lat: 36.5726,
            lng: 136.6665,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Wooden lattice fronts, geta-free quiet, low voices in the lanes.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "In the afternoon the sun slants down the lanes and picks out the lattice fronts of the old tea houses.",
          },
          summary:
            "The old tea-house lanes are best walked in early afternoon, after the lunch rush, with the lattice fronts lit and room to stop at the corners.",
          aesthetic: ["wooden lattice", "dark timber", "stone paving"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "15:30",
        durationMinutes: 60,
        place: {
          name: "Sai River Bank at Umenohashi",
          kind: "walk",
          neighborhood: "Higashiyama",
          coordinates: {
            lat: 36.5706,
            lng: 136.6651,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "River over stones, wind in the bare bank trees, an occasional bicycle bell.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "sunset",
            note: "The open bank faces the low afternoon sun, so the water and the far-bank houses turn gold as the day ends.",
          },
          summary:
            "Walking the river bank below the tea quarter in late afternoon gives you the long low light on the water and the street lamps coming on across the river.",
          aesthetic: ["river stone", "bare trees"],
        },
        dependsOn: ["end"],
      },
      {
        startTime: "17:00",
        durationMinutes: 90,
        place: {
          name: "Oden along Katamachi",
          kind: "food",
          neighborhood: "Katamachi",
          coordinates: {
            lat: 36.5632,
            lng: 136.6537,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Simmering broth, a counter full of low talk, steamed-up windows.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Indoors by lamp and street light, with winter dark outside the windows.",
          },
          summary:
            "Kanazawa eats oden, a simmered pot of daikon, tofu and fish cakes, in the lanes of Katamachi, and an early table in winter means a warm counter before the evening crowds.",
          aesthetic: ["steamed windows", "wood counters"],
        },
        dependsOn: ["dinner", "end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Oyama Shrine",
            kind: "sacred",
            neighborhood: "Oyamacho",
            coordinates: {
              lat: 36.5646,
              lng: 136.6587,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Gravel and a few voices, the gate's wood creaking in the cold.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "morning",
              note: "Morning sun comes through the grounds' trees and lands on the stained-glass gate in patches.",
            },
            summary:
              "A short walk from the garden, with grounds open early and quiet in the morning.",
            aesthetic: ["dark timber", "stained glass"],
            reason:
              "It shares the early quiet and the trees of the garden, but trades the pond paths for a single gate and courtyard.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Tea along Hirosaka Street",
            kind: "coffee",
            neighborhood: "Kenrokumachi",
            coordinates: {
              lat: 36.5633,
              lng: 136.6585,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Whisk against a bowl, a low radio, almost no one speaking.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Paper-screened windows give an even grey light at any hour.",
            },
            summary:
              "Matcha and a small sweet are served on the same streets at this hour, in rooms quiet enough to hear the whisk.",
            aesthetic: ["tatami", "paper screens"],
            reason:
              "Same streets and the same warm-up after the garden, trading coffee for matcha and a quieter room.",
          },
          {
            name: "Coffee beside the Kanazawa 21st Century Museum",
            kind: "coffee",
            neighborhood: "Hirosaka",
            coordinates: {
              lat: 36.5607,
              lng: 136.6584,
            },
            sensory: {
              energy: "balanced",
              acoustic: "chatter",
              crowd: "steady",
              texture: "Cup noise, glass walls, voices rising and falling.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "Glass facades give flat bright light in the morning.",
            },
            summary:
              "A livelier corner of the same district, with more people and louder talk over a morning coffee.",
            aesthetic: ["glass", "white walls"],
            reason:
              "Same neighborhood and same coffee hour, trading quiet rooms for a busier, more open one.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Nomura-ke Samurai House Gardens",
            kind: "garden",
            neighborhood: "Nagamachi",
            coordinates: {
              lat: 36.5617,
              lng: 136.6522,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Pond water, wood floors, hardly a sound.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "The veranda looks onto the garden, with soft diffuse light through the morning.",
            },
            summary:
              "A small garden by the lanes, with a pond and bare maples seen from a veranda.",
            aesthetic: ["raked gravel", "dark timber"],
            reason:
              "Same district and the same earthen walls, trading the lane walk for a seat above a small garden.",
          },
          {
            name: "Korinbo Streets",
            kind: "walk",
            neighborhood: "Korinbo",
            coordinates: {
              lat: 36.5604,
              lng: 136.6564,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Traffic, shop voices, crowds crossing at the lights.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "Open streets take whatever sky there is at this hour.",
            },
            summary:
              "The city's main shopping streets a short walk from the lanes, busier and louder at this hour.",
            aesthetic: ["concrete", "glass"],
            reason:
              "Same neighborhood edge and the same hour, trading the quiet lanes for crowds and traffic.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Soba along Higashi Chaya Street",
            kind: "food",
            neighborhood: "Higashiyama",
            coordinates: {
              lat: 36.5724,
              lng: 136.666,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Steam from the pot, low talk, chopsticks on bowls.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Rooms behind the lattice fronts give soft indoor light at lunch.",
            },
            summary:
              "A bowl of hot soba with tempura is the usual lunch on the tea-quarter streets in winter.",
            aesthetic: ["wooden lattice", "tatami"],
            reason:
              "Same meal hour, trading the loud seafood counters for a calmer room near the tea lanes.",
          },
          {
            name: "Sushi along Omicho Street",
            kind: "food",
            neighborhood: "Omicho",
            coordinates: {
              lat: 36.5715,
              lng: 136.6578,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Orders called, knives on boards, a line at the door.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Bright indoor counters whatever the weather.",
            },
            summary:
              "Sushi counters on the streets around Omicho serve winter fish at lunch with a crowd at the door.",
            aesthetic: ["pale wood", "lanterns"],
            reason: "Same fish and the same streets, trading a bowl for sushi and a busier room.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Kazue-machi Chaya Street",
            kind: "walk",
            neighborhood: "Kazuemachi",
            coordinates: {
              lat: 36.5689,
              lng: 136.6625,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "River beside the lane, wooden fronts, hardly anyone.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The lane runs by the river, with low afternoon sun on the wooden fronts.",
            },
            summary: "A smaller tea-house lane along the river, quiet in the afternoon.",
            aesthetic: ["wooden lattice", "willow trees"],
            reason:
              "Same tea-house fronts as the main quarter, trading the crowd for a short riverside lane.",
          },
          {
            name: "Sweets along Higashi Chaya Street",
            kind: "coffee",
            neighborhood: "Higashiyama",
            coordinates: {
              lat: 36.5727,
              lng: 136.6667,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Tourists, shop calls, paper wrappers.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Covered shopfronts keep an even light as the afternoon moves.",
            },
            summary:
              "The sweet shops on the main lane sell gold-leaf soft serve and tea, busiest in the afternoon.",
            aesthetic: ["wooden lattice", "gold leaf"],
            reason:
              "Same lane as the quiet walk, trading peace for the afternoon crowd and sweets.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Asano River Bank near Kazue-machi",
            kind: "walk",
            neighborhood: "Kazuemachi",
            coordinates: {
              lat: 36.5693,
              lng: 136.66,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Flowing water, bare trees, hardly a footstep.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "Open river bank takes the last low light on the water.",
            },
            summary:
              "A quieter river bank across the tea quarter, with the same low light over the water.",
            aesthetic: ["river stone", "bare trees"],
            reason:
              "Same river walk and the same hour, trading the Sai's wider view for a smaller, quieter river.",
          },
          {
            name: "Omicho Dori Street",
            kind: "walk",
            neighborhood: "Omicho",
            coordinates: {
              lat: 36.5715,
              lng: 136.6575,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Voices, bicycles, doors opening onto warm rooms.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "Street lamps start to take over as the daylight drops.",
            },
            summary:
              "The busier streets around Omicho in the late afternoon, with lights coming on in the doorways.",
            aesthetic: ["lanterns", "concrete"],
            reason:
              "Same part of the city and the same hour, trading the river for busy streets and doorway light.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Soba in Nagamachi",
            kind: "food",
            neighborhood: "Nagamachi",
            coordinates: {
              lat: 36.5615,
              lng: 136.653,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Steam, a quiet room, wooden chairs on boards.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm indoor light with the dark lanes outside.",
            },
            summary:
              "A quiet bowl of hot soba in the samurai district is a calmer way to end an early evening.",
            aesthetic: ["dark timber", "tatami"],
            reason:
              "Same early dinner hour, trading the oden counters for a smaller, calmer room in Nagamachi.",
          },
          {
            name: "Izakaya along Katamachi",
            kind: "bar",
            neighborhood: "Katamachi",
            coordinates: {
              lat: 36.5635,
              lng: 136.654,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Clinking glasses, shouted orders, crowded rows of tables.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Bright indoor lamps and neon outside after dark.",
            },
            summary:
              "The izakayas along Katamachi fill in the early evening with grilled fish, sake and a loud crowd.",
            aesthetic: ["neon", "dark timber"],
            reason:
              "Same streets and same evening, trading the quiet counters for a packed, loud room.",
          },
        ],
      },
    ],
  },
};
