import type { WrittenDay } from "./written-day";
import { BOLOGNA_START_REQUEST } from "./quick-starts";

/**
 * Bologna's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6 January
 * (generation 072523f2-b361-4b32-8d8a-a31d9edf92dc). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const BOLOGNA_CHRISTMAS_DAY: WrittenDay = {
  request: { ...BOLOGNA_START_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: "late",
      end: "late",
      company: null,
    },
    dek: "A late-morning start under the porticoes of Piazza Maggiore, a long afternoon of Quadrilatero lanes and the two towers, then a late tagliatelle dinner and drinks in the university quarter that run past midnight.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Piazza Maggiore",
          kind: "coffee",
          neighborhood: "Centro Storico",
          coordinates: {
            lat: 44.4939,
            lng: 11.3431,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Cups on saucers under the arcades, church bells, a slow Saturday crowd crossing the square.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "morning",
            note: "The porticoes keep the tables in shade while the square in front fills with low winter sun through the morning.",
          },
          summary:
            "Espresso and a cornetto at the counter is the local morning order, and by ten the square is awake without being crowded yet.",
          aesthetic: ["terracotta arcades", "stone paving"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "11:15",
        durationMinutes: 60,
        place: {
          name: "Basilica di San Petronio",
          kind: "sacred",
          neighborhood: "Centro Storico",
          coordinates: {
            lat: 44.4935,
            lng: 11.3428,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "steady",
            texture:
              "Footsteps echoing on the stone floor, a low hum of visitors, cold air from the nave.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "midday",
            note: "Daylight comes in high through the clerestory windows and lies in long pale bars across the floor around midday.",
          },
          summary:
            "A big church, open every day, that gives the group a quiet hour to look up before the lanes get busy. Dress warmly, as the nave stays cold.",
          aesthetic: ["bare brick", "pale stone"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "12:45",
        durationMinutes: 90,
        place: {
          name: "Tortellini along Via Pescherie Vecchie",
          kind: "food",
          neighborhood: "Quadrilatero",
          coordinates: {
            lat: 44.4943,
            lng: 11.3452,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Shutters and crates at the food stalls, cheese and cured meat on display, voices bouncing off the narrow walls.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The lane is narrow, so the sun reaches the pavement only around midday and the stalls stay in cool shade the rest of the time.",
          },
          summary:
            "At lunch the lane is at its fullest, with tortellini in broth, mortadella and tagliatelle on the tables and counters around the stalls.",
          aesthetic: ["market stalls", "worn stone"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "14:30",
        durationMinutes: 45,
        place: {
          name: "Due Torri",
          kind: "architecture",
          neighborhood: "Centro Storico",
          coordinates: {
            lat: 44.4943,
            lng: 11.3467,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Scooter bells, street musicians, groups photographing the leaning brick.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "In the afternoon the sun comes from the south-west and warms the brick on the sides facing the street.",
          },
          summary:
            "The two leaning towers stand at a crossroads where five streets meet, and a lap around them in the afternoon sun is a short, easy walk after lunch.",
          aesthetic: ["leaning brick", "medieval stone"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "15:30",
        durationMinutes: 75,
        place: {
          name: "Via Zamboni and Piazza Verdi",
          kind: "walk",
          neighborhood: "Università",
          coordinates: {
            lat: 44.4968,
            lng: 11.3517,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Students talking outside the faculty doors, bicycles on cobbles, graffiti on the arcade walls.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The arcades keep the pavement shaded all afternoon, while the road itself catches the last long sun.",
          },
          summary:
            "The main street of the university quarter is a walk of porticoes and posters, and on a Saturday afternoon it is full of people on their way to the square.",
          aesthetic: ["arcades", "painted plaster"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "17:00",
        durationMinutes: 45,
        place: {
          name: "Coffee on Via del Pratello",
          kind: "coffee",
          neighborhood: "Pratello",
          coordinates: {
            lat: 44.4957,
            lng: 11.3319,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "steady",
            texture:
              "Chairs scraping on the pavement, a spritz or two already poured, dogs under the tables.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The street runs under arcades, so the late light reaches only the far end and the tables sit in an even shade.",
          },
          summary:
            "At this hour the street shifts from coffee to aperitivo, and a late-afternoon stop here is a rest before the long evening.",
          aesthetic: ["arcades", "chalkboard menus"],
        },
        dependsOn: ["travel", "start"],
      },
      {
        startTime: "18:00",
        durationMinutes: 60,
        place: {
          name: "Santo Stefano",
          kind: "sacred",
          neighborhood: "Centro Storico",
          coordinates: {
            lat: 44.4918,
            lng: 11.3482,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Candle smell, cool brick courtyards, a few steps echoing between the linked chapels.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "The light inside is dim and low and does not change much by the hour, so any time of day suits it.",
          },
          summary:
            "A group of linked old churches and courtyards, open every day, that gives the friends an hour of quiet before the evening starts.",
          aesthetic: ["bare brick", "carved stone"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "19:15",
        durationMinutes: 90,
        place: {
          name: "Aperitivo along Via Santo Stefano",
          kind: "bar",
          neighborhood: "Centro Storico",
          coordinates: {
            lat: 44.4903,
            lng: 11.3503,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Glasses of Pignoletto and spritz on small tables, plates of cold cuts, Christmas lights strung over the arcades.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the street is lit from above by hanging lights and from the side by the bar windows, so faces stay warm and clear.",
          },
          summary:
            "This is the hour for a glass of Pignoletto or a spritz with a plate of cold cuts, in the arcades that stay lit through the holidays.",
          aesthetic: ["warm lamplight", "arcades"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
      {
        startTime: "21:15",
        durationMinutes: 120,
        place: {
          name: "Tagliatelle on Via Clavature",
          kind: "food",
          neighborhood: "Quadrilatero",
          coordinates: {
            lat: 44.4941,
            lng: 11.3441,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Full tables spilling toward the lane, plates of pasta passing overhead, laughter and clinking glasses.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "At night the lane is lit by shop signs and window lamps, with strings of lights overhead in this season.",
          },
          summary:
            "A late dinner of tagliatelle al ragù, with a bottle of red from the hills, is how Bologna spends a Saturday night, and the lane is full until well past ten.",
          aesthetic: ["warm lamplight", "worn stone"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
      {
        startTime: "23:30",
        durationMinutes: 75,
        place: {
          name: "Drinks around Piazza Verdi",
          kind: "bar",
          neighborhood: "Università",
          coordinates: {
            lat: 44.4965,
            lng: 11.3512,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Students on the steps with cans and plastic cups, music from open doors, voices at full volume.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the square is lit by the theatre facade and street lamps, with the crowd standing in pools of orange light.",
          },
          summary:
            "On a Saturday night the square fills with students and stays loud past midnight, a good place to end a lively day outdoors with a last drink.",
          aesthetic: ["orange streetlight", "stone steps"],
        },
        dependsOn: ["end", "company", "travel"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee on Via Clavature",
            kind: "coffee",
            neighborhood: "Quadrilatero",
            coordinates: {
              lat: 44.4941,
              lng: 11.3441,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Shutters going up, a few cups at the counter, the lane still quiet.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "The narrow lane stays in shade through the morning.",
            },
            summary: "A quieter morning coffee in the lanes, before the shops open.",
            aesthetic: ["worn stone", "shutters"],
            reason:
              "It is the same coffee and cornetto, in a quieter lane with fewer people than the square.",
          },
          {
            name: "Coffee along Via Rizzoli",
            kind: "coffee",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4935,
              lng: 11.3464,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shoppers with bags, trams of voices, cups clinking at crowded counters.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The wide street takes the morning sun along its whole length.",
            },
            summary:
              "A busier coffee on the main shopping street, with a crowd that builds from ten on a Saturday.",
            aesthetic: ["shop fronts", "stone paving"],
            reason:
              "It keeps the coffee and the morning hour but trades the arcade calm for a crowded street.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Cortile di Palazzo d'Accursio",
            kind: "architecture",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4937,
              lng: 11.3434,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A courtyard under the town hall, steps and stone, very little noise.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The courtyard gets direct light only around midday and is in shade the rest of the time.",
            },
            summary: "A quiet courtyard next to the square that can be walked through at any hour.",
            aesthetic: ["stone steps", "brick walls"],
            reason:
              "It stays on the same square as the basilica but swaps the nave for an open courtyard.",
          },
          {
            name: "Piazza del Nettuno",
            kind: "walk",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4943,
              lng: 11.3433,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Buskers and tourists around the bronze fountain, pigeons on the paving.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The open square catches the full midday light.",
            },
            summary: "The square beside the basilica, where the fountain draws a crowd at midday.",
            aesthetic: ["bronze", "stone paving"],
            reason:
              "It is the same stretch of the centre, traded from a quiet interior to an open, busy square.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Pasta along Via Drapperie",
            kind: "food",
            neighborhood: "Quadrilatero",
            coordinates: {
              lat: 44.4945,
              lng: 11.3455,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Counters with hand-rolled pasta in the windows, a steady flow of shoppers.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "Awnings keep the lane in even shade at midday.",
            },
            summary:
              "A calmer lunch of pasta by the shop windows, a street away from the busiest lane.",
            aesthetic: ["awnings", "worn stone"],
            reason:
              "It keeps the Quadrilatero lunch of fresh pasta but trades the crush for a steadier street.",
          },
          {
            name: "Aperitivo on Piazza Santo Stefano",
            kind: "bar",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4915,
              lng: 11.3483,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Tables spilling across the sloping square, voices overlapping, glasses everywhere.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The open square takes the midday sun on its paving.",
            },
            summary: "A louder, standing lunch of snacks and wine on the square on a Saturday.",
            aesthetic: ["stone paving", "brick facades"],
            reason:
              "It keeps the food-and-drink lunch in the centre but trades a sit-down meal for a crowded square.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Giardini Margherita",
            kind: "garden",
            neighborhood: "Santo Stefano",
            coordinates: {
              lat: 44.488,
              lng: 11.3555,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Bare trees, gravel paths, dog walkers and a pond.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low afternoon sun comes through the bare branches in long strips.",
            },
            summary: "The city park, open every day, for a quiet walk after lunch.",
            aesthetic: ["bare trees", "gravel paths"],
            reason: "It keeps the afternoon outdoors but trades the crossroads crowd for a park.",
          },
          {
            name: "Via Rizzoli",
            kind: "walk",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4936,
              lng: 11.3461,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Saturday shoppers with bags, street musicians, lights strung overhead.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The wide street holds the afternoon light along its length.",
            },
            summary:
              "The shopping street that leads straight to the towers, at its fullest on a Saturday.",
            aesthetic: ["shop fronts", "string lights"],
            reason: "It is on the same route to the towers but trades the monument for the crowd.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Via Santo Stefano",
            kind: "walk",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4905,
              lng: 11.3499,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "A long arcade of palazzi, steady footsteps, shop windows lit for the season.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The arcade keeps the pavement in even shade all afternoon.",
            },
            summary: "A calmer arcade walk, a few streets from the university lanes.",
            aesthetic: ["arcades", "painted plaster"],
            reason: "It keeps the porticoes but trades the student crowd for a steadier street.",
          },
          {
            name: "Piazza Verdi",
            kind: "walk",
            neighborhood: "Università",
            coordinates: {
              lat: 44.4965,
              lng: 11.3512,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Students on the steps, music from open doors, voices at full volume.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The open square catches the late afternoon sun on its steps.",
            },
            summary: "The square at the end of the street, already full on a Saturday afternoon.",
            aesthetic: ["stone steps", "theatre facade"],
            reason: "It is the end of the same walk, traded for a louder, standing crowd.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Tea near Piazza San Martino",
            kind: "coffee",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4968,
              lng: 11.3416,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A small quiet square, a few tables, cups and low voices.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The square lies in shade by late afternoon.",
            },
            summary: "A quiet cup of tea or coffee on a small square a few minutes from Pratello.",
            aesthetic: ["brick facades", "small tables"],
            reason:
              "It keeps the break but trades the street's aperitivo crowd for a quiet square.",
          },
          {
            name: "Spritz on Piazza Aldrovandi",
            kind: "bar",
            neighborhood: "Università",
            coordinates: {
              lat: 44.4975,
              lng: 11.3545,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Students with spritz glasses on the steps, music and shouting across the square.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The open square holds the last sun on its east side.",
            },
            summary: "An early spritz on a student square, at its busiest on a Saturday.",
            aesthetic: ["stone paving", "brick facades"],
            reason: "It keeps the aperitivo hour but trades the street for a crowded square.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Chiesa di San Giacomo Maggiore",
            kind: "sacred",
            neighborhood: "Università",
            coordinates: {
              lat: 44.4964,
              lng: 11.3527,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Cool air, painted chapels, the sound of your own steps.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The light inside is dim and constant, so the hour barely matters.",
            },
            summary:
              "A church on Via Zamboni, open every day, that is nearly empty in the early evening.",
            aesthetic: ["painted chapels", "bare brick"],
            reason:
              "It keeps the quiet church hour but trades the linked courtyards for one nave on the student street.",
          },
          {
            name: "Piazza Santo Stefano",
            kind: "walk",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4915,
              lng: 11.3483,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Crowds on the sloping square, lights in the arcades, bells.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The last light fades on the brick facades while the arcade lamps come on.",
            },
            summary: "The square in front of the churches, full of people on a Saturday evening.",
            aesthetic: ["brick facades", "string lights"],
            reason: "It shares the same churches but trades the interior for the crowd outside.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Wine along Via Santo Stefano",
            kind: "bar",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4908,
              lng: 11.35,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Small tables, low talk, glasses of wine under the arcades.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Window lamps light the arcade in a low, warm line.",
            },
            summary: "A calmer glass of wine under the same arcades, before dinner.",
            aesthetic: ["warm lamplight", "arcades"],
            reason:
              "It keeps the aperitivo and the street but trades the crowd for quieter tables.",
          },
          {
            name: "Spritz around Piazza Maggiore",
            kind: "bar",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4939,
              lng: 11.3431,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds under the lit arcades, spritz in plastic cups, voices echoing.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The square is lit by the facades and the seasonal lights.",
            },
            summary: "A louder, standing aperitivo on the main square on a Saturday night.",
            aesthetic: ["lit facades", "stone paving"],
            reason:
              "It keeps the aperitivo hour but trades the arcade tables for a crowded square.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Dinner on Via Santa Caterina",
            kind: "food",
            neighborhood: "Centro Storico",
            coordinates: {
              lat: 44.4931,
              lng: 11.3395,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "A narrow side street, a few full tables, low talk.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Window lamps light the street in a dim, even glow.",
            },
            summary: "A quieter late dinner of pasta in the lanes west of the main square.",
            aesthetic: ["warm lamplight", "brick walls"],
            reason: "It keeps the pasta dinner but trades the busy lane for a quieter side street.",
          },
          {
            name: "Late pasta on Via Zamboni",
            kind: "food",
            neighborhood: "Università",
            coordinates: {
              lat: 44.4962,
              lng: 11.3505,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Students at long tables, plates passing, noise from the street.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The arcade is lit by signs and windows at night.",
            },
            summary: "A louder, cheaper late dinner on the student street on a Saturday night.",
            aesthetic: ["arcades", "warm lamplight"],
            reason:
              "It keeps the pasta and the late hour but trades the old lane for the student street.",
          },
        ],
      },
      {
        stopIndex: 9,
        options: [
          {
            name: "Wine on Via del Pratello",
            kind: "bar",
            neighborhood: "Pratello",
            coordinates: {
              lat: 44.4957,
              lng: 11.3319,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Small tables, low talk, glasses of wine along the street.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Window lamps light the arcade in a warm line.",
            },
            summary: "A calmer last glass on the street of small bars west of the centre.",
            aesthetic: ["arcades", "warm lamplight"],
            reason: "It keeps the late drink but trades the loud square for quieter tables.",
          },
          {
            name: "Beer on Via Zamboni",
            kind: "bar",
            neighborhood: "Università",
            coordinates: {
              lat: 44.4968,
              lng: 11.3517,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds in the doorways, bottles in hand, music from every bar.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Bar signs light the arcade in changing colours.",
            },
            summary:
              "A louder last drink on the main student street, at its fullest after midnight.",
            aesthetic: ["arcades", "neon signs"],
            reason:
              "It keeps the late drink in the same quarter but trades the square for the crowded street.",
          },
        ],
      },
    ],
  },
};
