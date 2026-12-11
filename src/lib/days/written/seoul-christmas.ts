import type { WrittenDay } from "./written-day";
import { SEOUL_REQUEST } from "./city-days";

/**
 * Seoul's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * 173a9edf-f810-4666-a39e-105fdadab0a0). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const SEOUL_CHRISTMAS_DAY: WrittenDay = {
  request: { ...SEOUL_REQUEST, date: "2026-12-25" },
  day: {
    assumptions: {
      travel: "transit",
      start: "slow",
      dinner: "late",
      end: null,
      company: null,
    },
    dek: "A slow start with coffee in the lanes of Bukchon, a long walk along the Gyeongbokgung wall, Seochon's streets by afternoon, then Euljiro and Jongno after dark, ending in a late bar.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee in Samcheong-dong",
          kind: "coffee",
          neighborhood: "Samcheong-dong",
          coordinates: {
            lat: 37.5851,
            lng: 126.9815,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture:
              "Low talk behind glass doors, the hiss of espresso machines, cold air on the stairs.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "morning",
            note: "The lane runs between low hills, so the morning sun comes in sideways and warms the window seats first.",
          },
          summary:
            "A slow start fits this lane: the cafés fill their window tables from about ten, with hot americanos, sweet-potato lattes and pastries on the counters.",
          aesthetic: ["warm wood", "glass storefronts"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 105,
        place: {
          name: "Bukchon Hanok Village",
          kind: "walk",
          neighborhood: "Bukchon",
          coordinates: {
            lat: 37.5826,
            lng: 126.9836,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Footsteps on sloped pavement, tiled eaves overhead, a few voices drifting up from the lanes below.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "morning",
            note: "Late morning light drops low into the lanes and picks out the grey roof tiles and the dark wood of the gates.",
          },
          summary:
            "The lanes are public streets and stay open every day; late morning is after the first tour groups and before the lunchtime crowd. Keep your voice down, since people live behind these walls.",
          aesthetic: ["grey roof tiles", "dark timber gates"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:15",
        durationMinutes: 60,
        place: {
          name: "Mandu on Tongui-dong",
          kind: "food",
          neighborhood: "Tongui-dong",
          coordinates: {
            lat: 37.5792,
            lng: 126.9712,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "steady",
            texture:
              "Steam from kitchen windows, clatter of spoons, quiet talk in short lunch queues.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Lunch is eaten indoors under steady lamps, so the hour makes little difference to the light.",
          },
          summary:
            "Lunch hour on the lanes west of Anguk is for dumpling soup, noodles in clear broth and bowls of rice with a stew on the side, served fast and hot against the cold.",
          aesthetic: ["steamed windows", "plain tables"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "14:30",
        durationMinutes: 105,
        place: {
          name: "Gyeongbokgung Wall Walk",
          kind: "walk",
          neighborhood: "Sajik-ro",
          coordinates: {
            lat: 37.5759,
            lng: 126.9732,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Cold wind off Bugaksan, gravel crunching, long stretches of the wall with no one on it.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "afternoon",
            note: "In the afternoon the sun sits low over the palace wall and lights the stone on the street side in long bars.",
          },
          summary:
            "The wall is a public street outside the palace, so it is open on every date; walking it in the afternoon keeps the low sun on the stone and the crowds inside the gates.",
          aesthetic: ["grey stone wall", "bare ginkgo"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "16:30",
        durationMinutes: 90,
        place: {
          name: "Seochon",
          kind: "walk",
          neighborhood: "Seochon",
          coordinates: {
            lat: 37.5798,
            lng: 126.9703,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Narrow lanes, the smell of roasting coffee and grilled food, shutters rattling as cafés turn their lamps on.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "sunset",
            note: "The lanes run toward the hills, so the last of the afternoon light comes down them flat and turns the low rooftops orange before the lamps take over.",
          },
          summary:
            "West of the palace the streets are low, narrow and mixed: old hanok, small workshops and cafés side by side, best walked as the light drops and the windows start to glow.",
          aesthetic: ["low rooftops", "painted shutters"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "18:15",
        durationMinutes: 75,
        place: {
          name: "Cheonggyecheon Stream Walk",
          kind: "walk",
          neighborhood: "Jung-gu",
          coordinates: {
            lat: 37.5691,
            lng: 126.9779,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Water over stone, steps down from street level, the city's traffic muffled overhead.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the bridges and the lit walls above the water do the work, and the stream reflects them in long streaks.",
          },
          summary:
            "The stream runs below street level and is open every evening on the holidays; the lamps along the water make an easy, warm-lit walk between the palaces and Euljiro.",
          aesthetic: ["lit water", "stone embankment"],
        },
        dependsOn: ["travel", "dinner"],
      },
      {
        startTime: "20:00",
        durationMinutes: 120,
        place: {
          name: "Grilled Pork along Euljiro",
          kind: "food",
          neighborhood: "Euljiro",
          coordinates: {
            lat: 37.5663,
            lng: 126.9917,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Smoke and sizzle, soju glasses clinking, plastic stools scraping on the pavement.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark it is awnings, neon and grill glow, with no daylight left in the alleys.",
          },
          summary:
            "Late dinner is when these back streets are at their fullest: grilled pork belly with lettuce and garlic, cold noodles to finish, and a shared bottle at the next table.",
          aesthetic: ["neon signs", "steel grills"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "22:15",
        durationMinutes: 105,
        place: {
          name: "Beer and Anju in Ikseon-dong",
          kind: "bar",
          neighborhood: "Ikseon-dong",
          coordinates: {
            lat: 37.5743,
            lng: 126.9905,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Low doorways, lamp-lit courtyards, talk spilling out of rooms the size of a living room.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Strings of lamps and small windows light the lanes after dark and leave the rooftops in shadow.",
          },
          summary:
            "The old hanok lanes of Ikseon-dong stay open late and are full by this hour, with beer, makgeolli and small plates carried between rooms, a good place for one seat at a counter.",
          aesthetic: ["hanok timber", "warm lamps"],
        },
        dependsOn: ["end", "company"],
      },
      {
        startTime: "00:15",
        durationMinutes: 90,
        place: {
          name: "Late Coffee and Tea on Jongno 3-ga",
          kind: "coffee",
          neighborhood: "Jongno",
          coordinates: {
            lat: 37.571,
            lng: 126.9917,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture:
              "Shutters coming down, a few late stools still taken, the street emptying out.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The last open rooms keep low warm lamps on against a dark street.",
          },
          summary:
            "By this hour the street has thinned to a few rooms still serving hot barley tea, coffee and rice snacks, a quiet place to come down before the last ride home.",
          aesthetic: ["low lamps", "plain tables"],
        },
        dependsOn: ["end", "travel"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Samcheong-dong Park Path",
            kind: "walk",
            neighborhood: "Samcheong-dong",
            coordinates: {
              lat: 37.5878,
              lng: 126.9802,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Frozen leaves on the path, a distant dog, almost no one else.",
            },
            light: {
              exposure: "dappled",
              orientation: "se",
              bestWindow: "morning",
              note: "Bare branches let the low morning sun through in thin stripes across the path.",
            },
            summary:
              "A quiet wooded path just north of the cafés, better for a slow start with a thermos than a cup in a queue.",
            aesthetic: ["bare branches", "packed earth"],
            reason:
              "It stays in the same quarter at the same hour, but swaps the café for a still walk with nothing to order.",
          },
          {
            name: "Bakeries on Samcheong-ro",
            kind: "coffee",
            neighborhood: "Samcheong-dong",
            coordinates: {
              lat: 37.5841,
              lng: 126.9819,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Door chimes, trays set down on the counter, talk from the queue.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "morning",
              note: "Morning sun hits the shop windows and the pastries in the cases glow.",
            },
            summary:
              "The strip of bakeries and takeaway counters south of the lane, with coffee, bread and egg toast eaten standing or on the pavement.",
            aesthetic: ["glass cases", "wood counters"],
            reason:
              "It keeps the coffee and the morning, but trades a quiet seat for a busier street and a quicker stop.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Bukchon Cultural Center",
            kind: "architecture",
            neighborhood: "Bukchon",
            coordinates: {
              lat: 37.5816,
              lng: 126.9855,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Wooden floors, an inner courtyard, soft steps and low voices.",
            },
            light: {
              exposure: "dappled",
              orientation: "s",
              bestWindow: "midday",
              note: "The courtyard takes the high sun straight in, so midday is when the timber is warmest.",
            },
            summary:
              "A restored hanok with a quiet courtyard in the middle of the village, a place to sit down out of the wind.",
            aesthetic: ["hanok timber", "stone courtyard"],
            reason:
              "It stays among the same hanok lanes but trades the walking and the crowds for a seat in a still courtyard.",
          },
          {
            name: "Anguk Station Crossroads",
            kind: "walk",
            neighborhood: "Anguk",
            coordinates: {
              lat: 37.5765,
              lng: 126.9855,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds at the crossings, traffic, shop doors opening onto the pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "Open sky over a wide crossing, so midday light is flat and strong.",
            },
            summary:
              "The busy junction at the foot of the lanes, with street snacks, tourists and shop fronts all along the pavements.",
            aesthetic: ["shop signs", "pavement crowds"],
            reason:
              "It is the same walk down from the village, traded for crowds and street snacks instead of quiet lanes.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Tea Houses on Insa-dong Side Lanes",
            kind: "coffee",
            neighborhood: "Insa-dong",
            coordinates: {
              lat: 37.5744,
              lng: 126.986,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Teacups on wood, soft talk, steam from kettles.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Lamps and paper screens keep the rooms the same all afternoon.",
            },
            summary:
              "The lanes behind the main street serve hot teas, red bean porridge and rice cakes in small rooms, a gentler lunch than a dumpling counter.",
            aesthetic: ["paper screens", "dark wood"],
            reason:
              "It keeps the warm lunch and the same quarter, but trades the clatter and queues for a quiet room.",
          },
          {
            name: "Street Snacks at Gwangjang Market",
            kind: "market",
            neighborhood: "Jongno",
            coordinates: {
              lat: 37.5701,
              lng: 126.9996,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Griddles hissing, shouted orders, shoulders brushing in the aisles.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Strip lights and steam under a roof keep the aisles the same all day.",
            },
            summary:
              "Mung bean pancakes, tteokbokki and kimbap eaten at counters between the stalls, loud and fast.",
            aesthetic: ["steel counters", "steam"],
            reason:
              "It is still a quick hot lunch, but trades a seat for standing room in a crowded hall.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Sajik Park Hill Path",
            kind: "garden",
            neighborhood: "Sajik-dong",
            coordinates: {
              lat: 37.5757,
              lng: 126.9685,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Cold air, bare pines, gravel and the odd bird.",
            },
            light: {
              exposure: "dappled",
              orientation: "e",
              bestWindow: "afternoon",
              note: "Low afternoon sun slips through bare branches and lays stripes on the path.",
            },
            summary:
              "A short climb behind the shrine and the park, quiet in the afternoon and easy to do on a cold day.",
            aesthetic: ["bare pines", "packed earth"],
            reason:
              "It is the same stretch west of the palace, but swaps the street for a hill path with almost no one else on it.",
          },
          {
            name: "Gwanghwamun Square",
            kind: "walk",
            neighborhood: "Jongno",
            coordinates: {
              lat: 37.572,
              lng: 126.9769,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Wide pavements, wind off the avenue, groups taking pictures.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "afternoon",
              note: "Wide open sky, so the afternoon sun comes straight across the paving.",
            },
            summary:
              "The broad square in front of the palace gate, with the avenue and the hills behind it in clear view.",
            aesthetic: ["wide paving", "stone plaza"],
            reason:
              "It is within a short walk of the wall and keeps an open-air afternoon, but is wide and busy where the wall is narrow and quiet.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Seochon Lane Courtyards",
            kind: "architecture",
            neighborhood: "Seochon",
            coordinates: {
              lat: 37.5805,
              lng: 126.9692,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Quiet back alleys, a gate creaking, almost no one passing.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "sunset",
              note: "The back alleys catch the last light low and orange on the walls.",
            },
            summary:
              "The narrow residential lanes behind the main strip, quieter at this hour and good for the evening light on the walls.",
            aesthetic: ["stone walls", "low roofs"],
            reason:
              "It stays in Seochon and keeps the evening light, but leaves the busy main street for the quiet back lanes.",
          },
          {
            name: "Tongin Market",
            kind: "market",
            neighborhood: "Seochon",
            coordinates: {
              lat: 37.5807,
              lng: 126.9696,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Fried oil, paper trays, voices over the counters.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "A roofed lane lit by strip lights, the same at any hour.",
            },
            summary:
              "A covered lane of food stalls where you can fill a tray with small dishes and eat them standing.",
            aesthetic: ["strip lights", "stall counters"],
            reason:
              "It is in the same neighbourhood and the same hour, traded for a roofed crowd and a snack instead of a walk.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Cheonggye Plaza",
            kind: "viewpoint",
            neighborhood: "Jung-gu",
            coordinates: {
              lat: 37.569,
              lng: 126.9779,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Wind, running water, few people on the benches.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the lit spiral and the towers around make the whole plaza glow.",
            },
            summary:
              "The head of the stream, where you can sit with the lights and the water instead of walking along them.",
            aesthetic: ["lit water", "stone steps"],
            reason:
              "It is the start of the same stream, traded for a bench and a view instead of a long walk.",
          },
          {
            name: "Myeongdong Streets",
            kind: "walk",
            neighborhood: "Myeongdong",
            coordinates: {
              lat: 37.5636,
              lng: 126.9853,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music from shop doors, snack carts, crowds shoulder to shoulder.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Shop signs and hanging lights throw colour on every wall after dark.",
            },
            summary:
              "The pedestrian shopping streets are lit and crowded in the evening, with street food carts along the lanes.",
            aesthetic: ["neon signs", "paved streets"],
            reason:
              "It is a lit evening walk like the stream, traded for crowds, shops and street food.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Hot Pot and Stews near Euljiro 3-ga",
            kind: "food",
            neighborhood: "Euljiro",
            coordinates: {
              lat: 37.5665,
              lng: 126.992,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Pots bubbling at the table, steam on the windows, low talk.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm lamps against a dark window, with steam on the glass.",
            },
            summary:
              "A slower dinner of stews and hot pots in plain rooms on the same blocks, eaten at the table over a long time.",
            aesthetic: ["steamed windows", "plain tables"],
            reason:
              "It is the same blocks and the same late hour, traded for a seat at a bubbling pot instead of a smoky grill.",
          },
          {
            name: "Pubs and Chicken Along Euljiro Alleys",
            kind: "bar",
            neighborhood: "Euljiro",
            coordinates: {
              lat: 37.5662,
              lng: 126.9914,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Plastic stools on the pavement, clinking glasses, shouting across tables.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Neon and awning lamps light the alleys, with no daylight left.",
            },
            summary:
              "The beer alleys are at their fullest this late, with fried chicken, dried squid and cold beer on crowded pavement tables.",
            aesthetic: ["neon signs", "plastic stools"],
            reason:
              "It is the same alleys and hour, traded for a louder crowd and a beer in place of a meal.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Tea Rooms in Ikseon-dong",
            kind: "coffee",
            neighborhood: "Ikseon-dong",
            coordinates: {
              lat: 37.574,
              lng: 126.9908,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Low voices, tea poured, a heater ticking in the corner.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Small lamps and warm windows against the dark lanes.",
            },
            summary:
              "The small rooms of the same lanes serve hot teas and sweet rice snacks late, quieter than the bars next door.",
            aesthetic: ["hanok timber", "low lamps"],
            reason:
              "It stays in the same lanes, traded for a hot tea and a quiet seat instead of beer.",
          },
          {
            name: "Makgeolli Bars on Jongno 3-ga",
            kind: "bar",
            neighborhood: "Jongno",
            coordinates: {
              lat: 37.5706,
              lng: 126.9921,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Tin kettles, pancakes on the griddle, talk on top of talk.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Hanging bulbs and awnings give an orange glow along the alley.",
            },
            summary:
              "The alley's bars pour makgeolli from tin kettles with pancakes and tofu, packed and loud late into the night.",
            aesthetic: ["tin kettles", "orange bulbs"],
            reason:
              "It is a few streets from the same lanes, traded for a rowdy room and a rice wine instead of a seat at a counter.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Jogyesa Temple Gate",
            kind: "sacred",
            neighborhood: "Insa-dong",
            coordinates: {
              lat: 37.5744,
              lng: 126.9837,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Cold stone, a lantern glow, no sound but the wind.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "after-dark",
              note: "Lanterns and low floodlights are the only light, and the courtyard trees stand black against them.",
            },
            summary:
              "The temple courtyard is open to walk through, quiet and softly lit, a stop to finish the night without a drink.",
            aesthetic: ["stone paving", "painted timber"],
            reason:
              "It is a short walk from the same street, traded for a still courtyard and no cup in hand.",
          },
          {
            name: "Late Night Pojangmacha on Jongno",
            kind: "food",
            neighborhood: "Jongno",
            coordinates: {
              lat: 37.5705,
              lng: 126.9912,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Plastic tents, steam from pots, talk across a shared table.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Orange tent lamps along the pavement are the only light.",
            },
            summary:
              "The tented street stalls serve hot fish cakes, rice cakes in red sauce and soju late into the night.",
            aesthetic: ["orange tents", "steam"],
            reason:
              "It is the same street and the same late hour, traded for a livelier table and a hot snack instead of a quiet seat.",
          },
        ],
      },
    ],
  },
};
