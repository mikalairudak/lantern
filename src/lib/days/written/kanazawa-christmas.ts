import type { WrittenDay } from "./written-day";
import { KANAZAWA_START_REQUEST } from "./quick-starts";

/**
 * Kanazawa's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 6 December to 6 January
 * (generation 94616d56-6bcb-434b-aa70-a59877c5486b). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const KANAZAWA_CHRISTMAS_DAY: WrittenDay = {
  request: { ...KANAZAWA_START_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "evening",
      company: "partner",
    },
    dek: "An early start at Omicho market's seafood counters, then the Higashi Chaya lanes and the Kanazawa River bank, Kenrokuen's pines in the afternoon, and a quiet early dinner by Kazuemachi before a short walk back.",
    stops: [
      {
        startTime: "07:30",
        durationMinutes: 60,
        place: {
          name: "Coffee along Omicho Ichiba",
          kind: "coffee",
          neighborhood: "Omicho",
          coordinates: {
            lat: 36.5718,
            lng: 136.6577,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Shutters rattling up, crates of crab on trolleys, a few vendors calling low.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "morning",
            note: "The arcade roof keeps the light even and grey-white all morning, and the lamps over the fish counters do most of the work.",
          },
          summary:
            "Stalls start setting up around this time, so the lanes around the market are quiet enough to stand with a hot coffee and watch the crab and fish come in. Expect coffee and simple toast or rice balls from the stands at the edges.",
          aesthetic: ["wet concrete", "painted signs", "steel trays"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "08:45",
        durationMinutes: 75,
        place: {
          name: "Omicho Ichiba",
          kind: "market",
          neighborhood: "Omicho",
          coordinates: {
            lat: 36.5715,
            lng: 136.6575,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "steady",
            texture: "Ice scraped into trays, vendors calling prices, rubber boots on wet floors.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "morning",
            note: "The roof keeps the light the same all day, so there is no better hour for it; what changes is the crowd, thinnest in the first hours.",
          },
          summary:
            "Many counters open by around nine, and the first hour is the easiest for walking the lanes before the day's crowds arrive. Look at the crab, the sweet shrimp and the winter fish laid out on ice, and eat a small seafood bowl standing or at a counter.",
          aesthetic: ["glass cases", "ice", "painted signs"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "10:15",
        durationMinutes: 50,
        place: {
          name: "Oyama Jinja",
          kind: "sacred",
          neighborhood: "Oyama-cho",
          coordinates: {
            lat: 36.564,
            lng: 136.656,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Gravel underfoot, the creak of the wooden gate, a few voices in the courtyard.",
          },
          light: {
            exposure: "dappled",
            orientation: "s",
            bestWindow: "morning",
            note: "Light comes through the old trees across the gravel court in broken patches; by afternoon the gate falls into its own shade.",
          },
          summary:
            "The gate with its stained-glass top floor sits ten minutes' walk from the market and the grounds are open all day, so you can arrive while the court is still quiet. Walk the garden pond behind the main hall, where the paths are gravel and mossy stone.",
          aesthetic: ["dark timber", "moss", "gravel"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "11:30",
        durationMinutes: 75,
        place: {
          name: "Naga-machi Buke Yashiki District",
          kind: "walk",
          neighborhood: "Nagamachi",
          coordinates: {
            lat: 36.5632,
            lng: 136.6495,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Packed-earth walls, a canal running beside the lane, footsteps and little else.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "The lanes are narrow and the earthen walls are lit best when the sun is high enough to reach the foot of them, around the middle of the day.",
          },
          summary:
            "The old samurai quarter is a few lanes of earthen walls and stone-edged canals you can walk without paying anything, and the walls hold the light best around midday. In winter some walls wear straw mats, a covering you can see all along the lanes.",
          aesthetic: ["earthen walls", "stone", "straw mats"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "12:55",
        durationMinutes: 65,
        place: {
          name: "Soba and tempura near Korinbo",
          kind: "food",
          neighborhood: "Korinbo",
          coordinates: {
            lat: 36.5612,
            lng: 136.658,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Low talk, bowls on wooden counters, the hiss of a fryer from the back.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Mostly indoors, so the light is the lamps and the winter glare off the pavement outside.",
          },
          summary:
            "Lunch in the streets around Korinbo means hot noodles and tempura at this hour, with the mid-day office and shopper crowd around you. A bowl of Kaga-style food or a set meal fits a cold day.",
          aesthetic: ["raw timber", "paper lanterns", "steam"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "14:15",
        durationMinutes: 100,
        place: {
          name: "Kenrokuen",
          kind: "garden",
          neighborhood: "Kenrokumachi",
          coordinates: {
            lat: 36.5621,
            lng: 136.6628,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "steady",
            texture:
              "Gravel, rope-hung pines, a stream running beside the paths, camera shutters now and then.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "In winter the sun is low and the pines throw long shadows across the lawns; the afternoon is when the garden's lake turns the colour of the sky.",
          },
          summary:
            "The garden's pines are held up with rope tents in winter, a sight you can walk straight under, and the afternoon sun is low and gold on the lawns. Walk around the pond to the Kasumigaike lake side, where the benches face the water.",
          aesthetic: ["rope-tied pines", "still water", "stone lanterns"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "16:20",
        durationMinutes: 60,
        place: {
          name: "Higashi Chaya District",
          kind: "walk",
          neighborhood: "Higashiyama",
          coordinates: {
            lat: 36.572,
            lng: 136.6659,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "steady",
            texture:
              "Stone paving, latticed wooden fronts, shamisen sometimes drifting from an upper floor.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The lanes are narrow, so the last light slides along the lattice fronts and the street lamps come on as the sky fades.",
          },
          summary:
            "The teahouse lanes are at their calmest in the late afternoon, once the day-trip crowd thins and the lamps come on. Walk the main street and the side lanes, and warm up with tea and sweets at a teahouse.",
          aesthetic: ["wooden lattice", "stone paving", "paper lamps"],
        },
        dependsOn: ["travel", "end"],
      },
      {
        startTime: "17:25",
        durationMinutes: 75,
        place: {
          name: "Kaga cuisine along Kazuemachi",
          kind: "food",
          neighborhood: "Kazuemachi",
          coordinates: {
            lat: 36.5697,
            lng: 136.6644,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Low talk behind sliding doors, the river quiet below the lane, wood and tatami.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The river bank is lit by lamps along the water, and inside the rooms the light is warm and low.",
          },
          summary:
            "An early dinner on this stretch of the Asano River means Kaga-style set meals: winter crab and fish, simmered dishes, rice and soup. Eating around now leaves you a short walk home before the evening gets late.",
          aesthetic: ["dark timber", "tatami", "paper screens"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
      {
        startTime: "18:45",
        durationMinutes: 45,
        place: {
          name: "Asanogawa Riverbank Path",
          kind: "walk",
          neighborhood: "Kazuemachi",
          coordinates: {
            lat: 36.5688,
            lng: 136.6637,
          },
          sensory: {
            energy: "reflective",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Water running over stone, a few footsteps on the embankment, cold air off the river.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the bridges and lanterns reflect on the dark water, and the far bank sits in shadow.",
          },
          summary:
            "A slow walk along the river bank after dinner is a quiet way to end, with lamps along the water and little traffic. Cross one of the bridges and come back on the other bank.",
          aesthetic: ["stone embankment", "river", "lamplight"],
        },
        dependsOn: ["end", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Tea and sweets in Higashi Chaya",
            kind: "coffee",
            neighborhood: "Higashiyama",
            coordinates: {
              lat: 36.572,
              lng: 136.6659,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Stone lanes still empty, a shutter sliding open, nothing else.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "Early sun slides down the wooden lattices before the lanes fill.",
            },
            summary:
              "The teahouse lane is at its quietest around now, and a hot tea is easy to find when the first houses open.",
            aesthetic: ["wooden lattice", "stone paving"],
            reason:
              "Both are hot drinks before the day starts; this one trades the market's bustle for an empty lane, though it is a walk away.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Omicho Ichiba east lanes",
            kind: "market",
            neighborhood: "Omicho",
            coordinates: {
              lat: 36.571,
              lng: 136.658,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Quieter lanes of dry goods and vegetables, a cat on a doorstep.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "The same covered light, with fewer lamps in the dry-goods lanes.",
            },
            summary:
              "The side lanes sell vegetables, pickles and dry goods and are far less crowded than the seafood aisles.",
            aesthetic: ["painted signs", "wooden crates"],
            reason:
              "The same market and the same hour; it trades the crab counters for pickles and vegetables and a slower pace.",
          },
          {
            name: "Oyama Jinja Plaza",
            kind: "sacred",
            neighborhood: "Oyama-cho",
            coordinates: {
              lat: 36.564,
              lng: 136.656,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Voices at the main gate, cameras raised, gravel crunching.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The forecourt takes direct light around midday.",
            },
            summary: "The forecourt of the shrine is where groups gather around the main gate.",
            aesthetic: ["dark timber", "gravel"],
            reason:
              "It shares the morning hour and a short walk from the market; it trades the counters for a busier public court.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Kanazawa Station Tsuzumi Gate",
            kind: "architecture",
            neighborhood: "Kanazawa Station",
            coordinates: {
              lat: 36.578,
              lng: 136.648,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "busy",
              texture: "Travellers, rolling suitcases, announcements and the wooden gate overhead.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "Light pours through the glass dome onto the plaza in the morning.",
            },
            summary:
              "The big wooden gate and glass dome at the east exit are a short walk from the market and busiest in the morning.",
            aesthetic: ["glass", "timber", "steel"],
            reason:
              "It shares the morning hour and the short walk from the market; it trades the shrine's quiet for station crowds.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Nishi Chaya District",
            kind: "walk",
            neighborhood: "Nishi",
            coordinates: {
              lat: 36.561,
              lng: 136.6465,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "A short lane of lattice houses and almost no one.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The narrow lane keeps most of the sun off the lattices.",
            },
            summary:
              "A smaller teahouse lane than the one east of the river, mostly empty at midday.",
            aesthetic: ["wooden lattice", "stone"],
            reason:
              "It keeps the old streets and the hour; it trades the earthen walls for a tiny, nearly empty teahouse lane.",
          },
          {
            name: "Korinbo Shopping Streets",
            kind: "shop",
            neighborhood: "Korinbo",
            coordinates: {
              lat: 36.5612,
              lng: 136.658,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shoppers, shop music and shutters, the lunchtime crowd streaming through.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "Open streets take direct light at midday.",
            },
            summary: "The busiest shopping streets in the centre, full around midday.",
            aesthetic: ["glass storefronts", "pavement"],
            reason:
              "It keeps the same hour and area; it trades the quiet lanes for the shopping crowd.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Tea and sweets in Higashi Chaya",
            kind: "coffee",
            neighborhood: "Higashiyama",
            coordinates: {
              lat: 36.572,
              lng: 136.6659,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Low voices in tatami rooms, a teapot set down on wood.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Indoor rooms lit by paper screens.",
            },
            summary:
              "A lighter option in the teahouse lanes: green tea and sweets rather than a full meal.",
            aesthetic: ["tatami", "paper screens"],
            reason:
              "It keeps the warm drink and the hour; it trades a full lunch for tea and sweets, further from the centre.",
          },
          {
            name: "Izakaya along Katamachi",
            kind: "bar",
            neighborhood: "Katamachi",
            coordinates: {
              lat: 36.56,
              lng: 136.656,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Plates on counters, talk across tables, a fryer going.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Indoor light, lamps over the counter.",
            },
            summary: "A livelier set of eating places in the Katamachi streets at this hour.",
            aesthetic: ["raw timber", "paper lanterns"],
            reason:
              "It keeps the hot meal and the hour; it trades the quiet noodle counter for a livelier street.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Ishikawa Prefectural Noh Theatre Lawn",
            kind: "garden",
            neighborhood: "Kenrokumachi",
            coordinates: {
              lat: 36.563,
              lng: 136.662,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Trimmed lawn, bare trees, almost no sound.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low afternoon sun crosses the lawn from the south.",
            },
            summary: "A quiet lawn beside the garden with few people in the afternoon.",
            aesthetic: ["lawn", "bare trees"],
            reason:
              "It keeps the green space and the afternoon light; it trades the famous pines for an empty lawn.",
          },
          {
            name: "Kanazawa Castle Park",
            kind: "walk",
            neighborhood: "Marunouchi",
            coordinates: {
              lat: 36.565,
              lng: 136.659,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Wide lawns, white walls, people photographing the gates.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The wide lawns hold the low afternoon sun.",
            },
            summary:
              "The castle grounds across the street are wide and open all day, busier than the garden.",
            aesthetic: ["white plaster", "stone walls", "lawn"],
            reason:
              "It is a few minutes' walk from the garden at the same hour; it trades the garden's hush for open lawns and more people.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Kazuemachi Chaya District",
            kind: "walk",
            neighborhood: "Kazuemachi",
            coordinates: {
              lat: 36.5697,
              lng: 136.6644,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "A short lane beside the river, a few lamps, nothing else.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The lamps along the river come on as the light fades.",
            },
            summary: "The smaller teahouse lane beside the river is quieter than the main one.",
            aesthetic: ["wooden lattice", "river"],
            reason:
              "It keeps the teahouse streets and the hour; it trades the main lane's passers-by for an almost empty one.",
          },
          {
            name: "Hyakumangoku Street",
            kind: "walk",
            neighborhood: "Katamachi",
            coordinates: {
              lat: 36.564,
              lng: 136.657,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds, shop music and lights along the main road.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Street lights and shop signs light the street after dark.",
            },
            summary:
              "The city's busiest street at the end of the day, full of shoppers and diners.",
            aesthetic: ["neon", "pavement"],
            reason:
              "It keeps the same hour and the evening stroll; it trades the quiet lanes for the biggest crowd.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Sushi along Omicho edges",
            kind: "food",
            neighborhood: "Omicho",
            coordinates: {
              lat: 36.5718,
              lng: 136.6577,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Knives on wood, low talk across the counter.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Indoor light, bright over the counter.",
            },
            summary: "An early dinner of sushi and winter seafood near the market lanes.",
            aesthetic: ["raw timber", "steel"],
            reason:
              "It shares the early dinner hour and the seafood; it trades the river lane for the market and a livelier counter.",
          },
          {
            name: "Izakaya in Katamachi",
            kind: "bar",
            neighborhood: "Katamachi",
            coordinates: {
              lat: 36.56,
              lng: 136.656,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Plates on counters, talk across tables.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Lamplit rooms with paper lanterns.",
            },
            summary: "Small plates and local drinks in the main evening streets.",
            aesthetic: ["raw timber", "paper lanterns"],
            reason:
              "It keeps the dinner hour and local food; it trades the river lane for a livelier street.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Ushi-no-Hone Bridge",
            kind: "walk",
            neighborhood: "Kazuemachi",
            coordinates: {
              lat: 36.5679,
              lng: 136.6628,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "A short stretch of bank, a bridge, still water.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The bridge lamps reflect on the water.",
            },
            summary: "A bridge and a short bank in the quietest stretch of the river.",
            aesthetic: ["stone", "river"],
            reason:
              "It keeps the river and the hour; it trades the longer path for a short, nearly empty bridge.",
          },
          {
            name: "Higashi Chaya Evening Street",
            kind: "walk",
            neighborhood: "Higashiyama",
            coordinates: {
              lat: 36.572,
              lng: 136.6659,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Visitors, lit teahouse fronts and shop doors open.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamps along the lattices come on after dark.",
            },
            summary: "The main teahouse street in the early evening, lit and busy.",
            aesthetic: ["wooden lattice", "paper lamps"],
            reason:
              "It keeps the evening stroll and the river's neighbourhood; it trades the empty bank for lit, busy lanes.",
          },
        ],
      },
    ],
  },
};
