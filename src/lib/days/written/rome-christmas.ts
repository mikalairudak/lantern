import type { WrittenDay } from "./written-day";
import { ROME_REQUEST } from "./city-days";

/**
 * Rome's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * 6daadfe5-d7eb-434d-b8d7-1b6b19f314fc). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const ROME_CHRISTMAS_DAY: WrittenDay = {
  request: { ...ROME_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: null,
      end: "early",
      company: null,
    },
    dek: "A slow Saturday through the centro storico: coffee at the Pantheon, a long stretch around Piazza Navona and Campo de' Fiori, an afternoon in the Jewish Ghetto and the Tiber's edge, then a late dinner in Trastevere.",
    stops: [
      {
        startTime: "09:30",
        durationMinutes: 45,
        place: {
          name: "Coffee on Piazza della Rotonda",
          kind: "coffee",
          neighborhood: "Pantheon",
          coordinates: {
            lat: 41.8986,
            lng: 12.4768,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Espresso cups on marble counters, the fountain running, tour guides gathering by the obelisk.",
          },
          light: {
            exposure: "open",
            orientation: "e",
            bestWindow: "morning",
            note: "The sun clears the buildings on the east side of the piazza by mid-morning and lands on the Pantheon's columns.",
          },
          summary:
            "Rome starts the day standing at a counter with a cornetto and a short espresso, and the streets around the Pantheon are full of counters that do exactly this at this hour.",
          aesthetic: ["travertine", "worn cobblestone"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "10:30",
        durationMinutes: 75,
        place: {
          name: "Pantheon",
          kind: "architecture",
          neighborhood: "Pantheon",
          coordinates: {
            lat: 41.8986,
            lng: 12.4769,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "busy",
            texture:
              "Echoing footsteps on the marble floor, low voices under the dome, a guide's whisper now and then.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "midday",
            note: "A shaft of light drops through the open oculus and slides across the floor and walls as the hour moves toward noon.",
          },
          summary:
            "Open every day, and still calmer before the lunchtime tour groups arrive; the beam from the oculus is stronger as the morning turns to midday.",
          aesthetic: ["Roman concrete", "marble floor"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "11:50",
        durationMinutes: 75,
        place: {
          name: "Piazza Navona",
          kind: "walk",
          neighborhood: "Parione",
          coordinates: {
            lat: 41.8992,
            lng: 12.4731,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Fountain water, street musicians, easels set up along the edges, children running across the cobbles.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "The long oval of the square gets full sun around noon, warming the ochre facades on its sides.",
          },
          summary:
            "A long oval you can cross end to end in a few minutes, with three fountains to stop at; by midday it is busy and the street performers are out.",
          aesthetic: ["baroque stone", "ochre plaster"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "13:20",
        durationMinutes: 80,
        place: {
          name: "Supplì and pizza al taglio near Campo de' Fiori",
          kind: "food",
          neighborhood: "Campo de' Fiori",
          coordinates: {
            lat: 41.8956,
            lng: 12.4722,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Paper-wrapped slices, a counter queue moving fast, plates clinking from the tables outside.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The square is in full sun at lunchtime, and the side streets fall into shade within a few steps.",
          },
          summary:
            "Lunch around here is Roman street food eaten standing or on a doorstep: fried rice supplì, pizza al taglio sold by weight, and a plate of pasta if the family wants to sit.",
          aesthetic: ["terracotta", "worn wood"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:00",
        durationMinutes: 90,
        place: {
          name: "Jewish Ghetto",
          kind: "walk",
          neighborhood: "Sant'Angelo",
          coordinates: {
            lat: 41.8923,
            lng: 12.4767,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Narrow lanes, the smell of frying artichokes, shutters half open, a bicycle bell now and then.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The lanes are narrow, so the afternoon sun comes in as bright stripes between buildings and leaves the lower walls in shade.",
          },
          summary:
            "A slow walk along Via del Portico d'Ottavia and the lanes around it, past the Turtle Fountain and the ruins of Portico d'Ottavia, with kosher bakeries and fried artichokes on the way.",
          aesthetic: ["ancient stone", "faded plaster"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "16:40",
        durationMinutes: 60,
        place: {
          name: "Lungotevere and Ponte Sisto",
          kind: "walk",
          neighborhood: "Regola",
          coordinates: {
            lat: 41.8937,
            lng: 12.4693,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Plane tree branches over the embankment, traffic muted below the wall, the river moving slowly.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "afternoon",
            note: "Low afternoon sun comes across the river from the west and warms the stone of the bridge before the light turns.",
          },
          summary:
            "A flat stretch along the Tiber to the pedestrian Ponte Sisto, a quieter hour after the lanes, with the light turning on the water as the afternoon ends.",
          aesthetic: ["river stone", "plane trees"],
        },
        dependsOn: ["travel", "end"],
      },
      {
        startTime: "17:50",
        durationMinutes: 60,
        place: {
          name: "Santa Maria in Trastevere",
          kind: "sacred",
          neighborhood: "Trastevere",
          coordinates: {
            lat: 41.8895,
            lng: 12.4699,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Candle smell, quiet footsteps on the mosaic floor, gold glimmering in the apse.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Inside, the gold mosaics glow under the lamps whatever the hour; the piazza outside is already in shade.",
          },
          summary:
            "Open to visitors every day and quiet at the end of the afternoon; the mosaics over the altar are lit and the piazza outside is starting to fill for the evening.",
          aesthetic: ["gold mosaic", "granite columns"],
        },
        dependsOn: ["end"],
      },
      {
        startTime: "19:10",
        durationMinutes: 60,
        place: {
          name: "Aperitivo on Piazza di Santa Maria in Trastevere",
          kind: "bar",
          neighborhood: "Trastevere",
          coordinates: {
            lat: 41.8897,
            lng: 12.4702,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Spritz glasses, small bowls of olives and chips, a fountain, groups settling in around the square.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Once the light has gone, the square is lit by shop windows, street lamps and the lights strung for the season.",
          },
          summary:
            "A drink and something small to nibble before a late dinner; this is the hour the square fills up and the aperitivo tables are taken.",
          aesthetic: ["warm lamplight", "stone fountain"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "20:45",
        durationMinutes: 120,
        place: {
          name: "Cacio e pepe along Via della Scala",
          kind: "food",
          neighborhood: "Trastevere",
          coordinates: {
            lat: 41.8905,
            lng: 12.4687,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Plates of pasta carried overhead, tables spilling onto the pavement, waiters calling orders in Roman dialect.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Warm yellow light from the doorways and strings of small lamps over the pavement tables.",
          },
          summary:
            "The late dinner: Roman pasta classics like cacio e pepe, carbonara and amatriciana, with tables outside and a long slow meal for the whole family.",
          aesthetic: ["terracotta", "string lights"],
        },
        dependsOn: ["dinner", "company", "end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee on Via della Maddalena",
            kind: "coffee",
            neighborhood: "Pantheon",
            coordinates: {
              lat: 41.8997,
              lng: 12.4783,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A side street with a few counters, cups on saucers, almost no tour groups.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "A narrow street, so the sun reaches only the upper floors in the morning.",
            },
            summary:
              "A side street a few steps behind the piazza, where the morning coffee comes with fewer people around.",
            aesthetic: ["plaster walls", "cobblestone"],
            reason:
              "Same morning espresso and cornetto, a street back from the piazza, trading the fountain view for quiet.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Sant'Ignazio di Loyola",
            kind: "sacred",
            neighborhood: "Pantheon",
            coordinates: {
              lat: 41.8991,
              lng: 12.48,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Soft footsteps on marble, a painted ceiling overhead, very few voices.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The ceiling fresco is lit from within and looks the same whatever the hour.",
            },
            summary:
              "A church a few minutes from the Pantheon, open to visitors, quieter at midday, with a painted ceiling that looks like it opens to the sky.",
            aesthetic: ["baroque fresco", "marble"],
            reason:
              "Same quiet, domed interior a few minutes away, trading the Pantheon's crowds and oculus for a painted ceiling.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Piazza di Sant'Eustachio",
            kind: "walk",
            neighborhood: "Sant'Eustachio",
            coordinates: {
              lat: 41.8984,
              lng: 12.4754,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "A small square with a church front, espresso cups at the corner, few musicians.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "A small square, so the midday sun reaches the middle and leaves the edges in shade.",
            },
            summary:
              "A smaller square a couple of minutes west of the Pantheon, where the noon hour is quieter and you can stand and look at the church front.",
            aesthetic: ["travertine", "plaster"],
            reason:
              "Same stop in the old centre on foot, trading the three fountains and performers for a smaller square.",
          },
          {
            name: "Piazza Navona fountains",
            kind: "walk",
            neighborhood: "Parione",
            coordinates: {
              lat: 41.8989,
              lng: 12.473,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Crowds three deep at the Fountain of the Four Rivers, buskers, easels, photographers.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "Midday sun hits the fountains directly and the water throws it back.",
            },
            summary:
              "The middle of the square at its busiest, standing at the main fountain among the crowd and the musicians.",
            aesthetic: ["baroque stone", "travertine"],
            reason:
              "Same square, spent at its centre in the crowd and the music instead of walking its edges.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Via dei Giubbonari",
            kind: "food",
            neighborhood: "Regola",
            coordinates: {
              lat: 41.8941,
              lng: 12.4727,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "A shopping street with a few sit-down places, a slower pace, plates on small tables.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "A straight street, so the sun reaches the pavement for a few hours around noon.",
            },
            summary:
              "A street a few steps from the square where lunch is a plate of pasta at a table instead of a slice on the move.",
            aesthetic: ["plaster", "worn stone"],
            reason:
              "Same Roman lunch near the square, trading the standing counters for a seat and a slower pace.",
          },
          {
            name: "Piazza Campo de' Fiori",
            kind: "food",
            neighborhood: "Campo de' Fiori",
            coordinates: {
              lat: 41.8957,
              lng: 12.4723,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Open-air tables packed together, voices overlapping, plates sliding past.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The whole square is in the sun at midday.",
            },
            summary:
              "Lunch on the square itself, at an outdoor table among the crowd, with the noise at its highest around the early afternoon.",
            aesthetic: ["cobblestone", "awnings"],
            reason:
              "Same area and the same lunch, eaten at an outdoor table in the thick of the square instead of on the move.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Portico d'Ottavia",
            kind: "architecture",
            neighborhood: "Sant'Angelo",
            coordinates: {
              lat: 41.8921,
              lng: 12.4774,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Broken columns and brick arches, a few cats, quiet traffic behind.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low afternoon sun picks out the brick and the edges of the columns.",
            },
            summary:
              "The ruins at the lane's end, a flat place to stand and look at the columns and brickwork in the afternoon light.",
            aesthetic: ["travertine", "brick"],
            reason:
              "Same neighbourhood and the same afternoon, standing at the ruin instead of walking the lanes.",
          },
          {
            name: "Via del Portico d'Ottavia",
            kind: "food",
            neighborhood: "Sant'Angelo",
            coordinates: {
              lat: 41.8926,
              lng: 12.4762,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture:
                "Tables along the lane, fried artichokes carried out, voices in several languages.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The sun runs along the lane in the afternoon, leaving one side lit and the other in shade.",
            },
            summary:
              "The main lane of the district at its busiest, with fried artichokes and sweets from the bakeries and a table outside if one is free.",
            aesthetic: ["plaster", "awnings"],
            reason:
              "Same district, spent at the tables and counters of the main lane instead of on the quiet backstreets.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Isola Tiberina",
            kind: "walk",
            neighborhood: "Ripa",
            coordinates: {
              lat: 41.8908,
              lng: 12.4777,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "River sound on both sides, a few benches, almost no one on the steps.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Open sky over the river, with the light lowering over the water in the afternoon.",
            },
            summary:
              "A short walk from the embankment onto the small island in the river, with steps down to the water and few people around.",
            aesthetic: ["river stone", "travertine"],
            reason:
              "Same river and the same quiet afternoon hour, trading the embankment for a small island with steps to the water.",
          },
          {
            name: "Campo de' Fiori in the late afternoon",
            kind: "walk",
            neighborhood: "Campo de' Fiori",
            coordinates: {
              lat: 41.8956,
              lng: 12.4722,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "busy",
              texture: "Stalls closing up, tables filling, voices rising as the afternoon ends.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The square drops into shade as the sun gets low, and the lamps come on.",
            },
            summary:
              "The square as the day winds down, when the stalls are packed up and the tables around the edge start to fill.",
            aesthetic: ["cobblestone", "awnings"],
            reason:
              "Same stretch of centro storico at the same hour, in the noise of a square instead of the quiet of the river.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "San Francesco a Ripa",
            kind: "sacred",
            neighborhood: "Trastevere",
            coordinates: {
              lat: 41.8854,
              lng: 12.4724,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Bare floor, candles, one or two people kneeling.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Inside the light is dim and warm whatever the hour.",
            },
            summary:
              "A smaller church south of the main piazza, usually almost empty at this time, with a quiet nave and a few candles.",
            aesthetic: ["baroque stone", "candlelight"],
            reason:
              "Same quiet church in Trastevere, trading the mosaics for a nearly empty nave a few minutes away.",
          },
          {
            name: "Piazza di Santa Maria in Trastevere",
            kind: "walk",
            neighborhood: "Trastevere",
            coordinates: {
              lat: 41.8897,
              lng: 12.4701,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture:
                "The fountain in the middle, people sitting on its steps, guitars, groups meeting up.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The church front catches the last light, then the square fills with lamp light.",
            },
            summary:
              "Staying out on the steps of the fountain as the square fills for the evening, with the church front lit behind.",
            aesthetic: ["stone fountain", "gold mosaic"],
            reason:
              "Same piazza and the same hour, spent among the people on the fountain steps instead of inside the church.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Wine on Via della Paglia",
            kind: "bar",
            neighborhood: "Trastevere",
            coordinates: {
              lat: 41.8893,
              lng: 12.4693,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "A quiet lane, small tables and a glass of wine, a few people talking low.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "A narrow lane lit by a few lamps and shop windows.",
            },
            summary:
              "A quiet lane just off the square where a glass of wine and something small is easy to get before dinner.",
            aesthetic: ["plaster", "warm lamplight"],
            reason:
              "Same pre-dinner drink in Trastevere, trading the crowded fountain square for a quiet lane.",
          },
          {
            name: "Spritz on Via della Scala",
            kind: "bar",
            neighborhood: "Trastevere",
            coordinates: {
              lat: 41.8902,
              lng: 12.4692,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Standing crowds in the street, glasses in hand, music from open doors.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Light from the doorways falls onto the street and the crowd.",
            },
            summary:
              "The busiest stretch for an aperitivo, with people standing in the street with a spritz and a snack.",
            aesthetic: ["plaster", "string lights"],
            reason:
              "Same pre-dinner drink and the same neighbourhood, taken standing in the street among the crowds.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Trattoria on Via della Pelliccia",
            kind: "food",
            neighborhood: "Trastevere",
            coordinates: {
              lat: 41.8891,
              lng: 12.4709,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "A few tables set in a quieter side street, plates arriving without a rush.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamps over the doors and a few candles on the tables.",
            },
            summary:
              "A side street where the late dinner is calmer: the same Roman pasta and meat dishes at a slower pace.",
            aesthetic: ["plaster", "warm lamplight"],
            reason:
              "Same Roman dinner in Trastevere, trading the packed pavement tables for a calmer side street.",
          },
        ],
      },
    ],
  },
};
