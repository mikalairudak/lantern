import type { WrittenDay } from "./written-day";
import { LONDON_REQUEST } from "./city-days";

/**
 * London's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * 14dcbf09-31c6-4e56-b86a-6733d51de031). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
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
    dek: "A slow Saturday along the South Bank: coffee under the railway arches at Borough, a river walk past the Globe and the National Theatre, a long late lunch, the lit streets of Covent Garden at dusk, then dinner and a pint in Soho.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 45,
        place: {
          name: "Coffee on Park Street",
          kind: "coffee",
          neighborhood: "Borough",
          coordinates: {
            lat: 51.5052,
            lng: -0.0925,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Cobbles underfoot, espresso machines hissing behind open doors, delivery vans nosing past the arches.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The street runs between tall brick walls, so the low winter sun only reaches the pavement in strips; mid-morning is the brightest it gets.",
          },
          summary:
            "Park Street fills with Saturday regulars by ten, and the coffee here comes with pastries and bacon rolls carried out to the kerb. Order, then drink it on the move so the day starts without a queue for a table.",
          aesthetic: ["brick arches", "cobbles"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "11:00",
        durationMinutes: 60,
        place: {
          name: "Borough Market",
          kind: "market",
          neighborhood: "Borough",
          coordinates: {
            lat: 51.5055,
            lng: -0.091,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Traders calling over the counters, steam from the hot food stalls, shoulders brushing in the aisles.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "midday",
            note: "The glass-and-iron roof gives an even grey light all day, with brighter patches where the roof opens over the central aisle at midday.",
          },
          summary:
            "Saturday is the market's full day, with every stall open and the cheese, mulled cider and hot sandwiches at their busiest. Come in the late morning to eat a bite standing up before the lunchtime crush builds.",
          aesthetic: ["cast iron", "timber stalls"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "12:15",
        durationMinutes: 75,
        place: {
          name: "South Bank riverside walk",
          kind: "walk",
          neighborhood: "Bankside",
          coordinates: {
            lat: 51.5081,
            lng: -0.0959,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Wide paved path, gulls over the water, buskers every few hundred metres.",
          },
          light: {
            exposure: "open",
            orientation: "s",
            bestWindow: "midday",
            note: "The path faces south across the Thames, so the winter sun sits low over the water and lights the far bank around midday.",
          },
          summary:
            "The path follows the river past the Globe, Tate Modern and the National Theatre towards Waterloo Bridge, flat and mostly pedestrian. At lunchtime the riverside is full of people, with the north bank buildings lit in full sun.",
          aesthetic: ["riverside", "concrete and brick"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "13:45",
        durationMinutes: 75,
        place: {
          name: "Pub lunch around Waterloo Bridge",
          kind: "food",
          neighborhood: "South Bank",
          coordinates: {
            lat: 51.5062,
            lng: -0.1148,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Radiators ticking, plates of roast and pie going past, steady talk from every table.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Mostly indoors with lamps on, so the light barely changes with the hour; the windows give a grey afternoon glow.",
          },
          summary:
            "The streets behind Waterloo Bridge keep pie, roast and a pint going through the afternoon, a proper sit-down after a morning on foot. Lunch here runs unhurried, with no rush for the table.",
          aesthetic: ["dark wood", "brass fittings"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "15:30",
        durationMinutes: 75,
        place: {
          name: "Covent Garden Piazza",
          kind: "walk",
          neighborhood: "Covent Garden",
          coordinates: {
            lat: 51.5117,
            lng: -0.1226,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Street performers drawing circles of onlookers, lights strung across the covered market, cobbles and shop windows.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "sunset",
            note: "The afternoon light goes low and amber across the piazza, and the festive lights start to read clearly against the dimming sky.",
          },
          summary:
            "The piazza is at its best in the last of the afternoon light, with the lights on and the performers at their busiest. Walk the arcades and the side streets towards Seven Dials while the shops stay lit.",
          aesthetic: ["Georgian arcades", "festive lights"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:15",
        durationMinutes: 30,
        place: {
          name: "Seven Dials",
          kind: "walk",
          neighborhood: "Covent Garden",
          coordinates: {
            lat: 51.5137,
            lng: -0.1275,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Seven narrow streets meeting at a column, shop windows glowing, footsteps on pavement.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dusk the streets run on shopfront and street lamps, warm and low, with decorations strung above the junction.",
          },
          summary:
            "A short walk from the piazza to the junction of seven streets, where the shopfronts and lamps are on by the evening. It makes a calm pause before dinner.",
          aesthetic: ["Georgian terraces", "lamplight"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:50",
        durationMinutes: 100,
        place: {
          name: "Dumplings along Lisle Street",
          kind: "food",
          neighborhood: "Chinatown",
          coordinates: {
            lat: 51.5114,
            lng: -0.1307,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Red lanterns overhead, steamer baskets arriving at crowded tables, roast ducks hanging in windows.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Once it is dark the lanterns and neon take over from the sky, so the street looks best after dark and flat before it.",
          },
          summary:
            "Chinatown's restaurants are packed with groups by six, so an early table for friends is easy: dumplings, noodles and roast meats shared across a round table. The lanterns are lit and the street is at its liveliest.",
          aesthetic: ["red lanterns", "neon signs"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "19:45",
        durationMinutes: 90,
        place: {
          name: "Pints around Soho Square",
          kind: "bar",
          neighborhood: "Soho",
          coordinates: {
            lat: 51.5154,
            lng: -0.1322,
          },
          sensory: {
            energy: "social",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Pubs spilling onto the pavement, glasses clinking, groups talking over each other.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Warm lamplight from the pub windows, with the square's trees strung in lights, and no daylight left to change it.",
          },
          summary:
            "The pubs and wine bars around the square are full by eight on a Saturday, with a pint or mulled wine in hand. It finishes the day with the whole group in one room, and everyone home by eleven.",
          aesthetic: ["tiled pub fronts", "warm lamplight"],
        },
        dependsOn: ["end", "company", "dinner"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Southwark Cathedral",
            kind: "sacred",
            neighborhood: "Borough",
            coordinates: {
              lat: 51.5062,
              lng: -0.0897,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Stone floors, low voices, a quiet organ or choir at services.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "morning",
              note: "Pale winter light comes through the high windows in the morning and stays soft all day.",
            },
            summary:
              "The cathedral opens in the morning and sits next to the market, a still alternative to a coffee street. Walk in for ten minutes before the market fills.",
            aesthetic: ["gothic stone", "stained glass"],
            reason: "Same neighbourhood and same hour, trading the coffee queue for stillness.",
          },
          {
            name: "Bread and pastries on Bermondsey Street",
            kind: "coffee",
            neighborhood: "Bermondsey",
            coordinates: {
              lat: 51.5017,
              lng: -0.0816,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture:
                "Queues on the pavement, trays of pastries carried out, bicycles leaning on the railings.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The street is narrow with low buildings, so the morning sun reaches the pavement for a while around mid-morning.",
            },
            summary:
              "Bermondsey Street is busy with weekend brunchers by ten, with coffee, pastries and eggs on every block. Livelier than Park Street, and a few minutes further on foot.",
            aesthetic: ["brick warehouses", "shopfronts"],
            reason:
              "Still coffee and pastries a short walk away, trading the arches for a livelier, busier street.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Southwark Cathedral",
            kind: "sacred",
            neighborhood: "Borough",
            coordinates: {
              lat: 51.5062,
              lng: -0.0897,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Stone floors, low voices, footsteps echoing under the vaults.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "midday",
              note: "Soft light through the windows keeps the nave even at midday.",
            },
            summary:
              "Next to the market, the cathedral is open through the day and stays quiet while the stalls fill outside. Go in for a few minutes instead of a lap through the aisles.",
            aesthetic: ["gothic stone", "stained glass"],
            reason: "Next door to the market, trading the crowd and the food stalls for quiet.",
          },
          {
            name: "Food stalls on Maltby Street",
            kind: "market",
            neighborhood: "Bermondsey",
            coordinates: {
              lat: 51.4994,
              lng: -0.0794,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Railway arches full of stalls, a crowd eating standing up, smoke from the grills.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "The arches keep the stalls in shade, so the light stays the same through the day and the lamps do the work.",
            },
            summary:
              "A Saturday street of stalls and arches with hot food and drinks, louder and more crowded than the main market. It is a short walk east.",
            aesthetic: ["railway arches", "brick"],
            reason: "The same food-stall idea in railway arches, trading space for a louder crowd.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Postman's Park",
            kind: "garden",
            neighborhood: "City of London",
            coordinates: {
              lat: 51.5166,
              lng: -0.0977,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Gravel paths, bare trees, a row of memorial tiles along the wall.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "midday",
              note: "Bare winter branches let pale light fall on the paths and the tiles at midday.",
            },
            summary:
              "A small park across the river from the South Bank, quiet at the weekend and open every day. Sit for a few minutes on a bench with the memorial tiles.",
            aesthetic: ["bare trees", "glazed tiles"],
            reason:
              "Still a walk and a pause outdoors, trading the river and the crowd for a quiet corner.",
          },
          {
            name: "Gabriel's Wharf",
            kind: "shop",
            neighborhood: "South Bank",
            coordinates: {
              lat: 51.5065,
              lng: -0.1087,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "busy",
              texture:
                "A small courtyard of low shops and food kiosks, groups queuing, music from a speaker.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "midday",
              note: "The courtyard faces the river and catches the low midday sun.",
            },
            summary:
              "A courtyard of small shops and food kiosks beside the river path, crowded on a Saturday. A busier stop than the open path.",
            aesthetic: ["painted kiosks", "paving"],
            reason: "Still on the river walk, trading the open path for a busy courtyard.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Tea on the Strand",
            kind: "coffee",
            neighborhood: "Strand",
            coordinates: {
              lat: 51.5102,
              lng: -0.1187,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Teapots on tables, low voices, traffic muffled by the windows.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Lamps and window light keep the rooms even at any hour.",
            },
            summary:
              "The Strand has tea rooms open through the afternoon, with sandwiches and cake at a slow pace. Quieter than a pub lunch and about ten minutes on foot.",
            aesthetic: ["tea rooms", "warm lamps"],
            reason:
              "Still a sit-down meal near the bridge, trading the pie and pint for a calmer tea.",
          },
          {
            name: "Street food on Southbank Centre Square",
            kind: "food",
            neighborhood: "South Bank",
            coordinates: {
              lat: 51.5058,
              lng: -0.1163,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Open kitchens, wooden stalls, crowds eating standing and at shared tables.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Open to the sky with strings of lights, which read better as the afternoon dims.",
            },
            summary:
              "A riverside square of food stalls on a Saturday afternoon, with queues and shared tables. Livelier than a pub, with the same walk.",
            aesthetic: ["timber stalls", "string lights"],
            reason:
              "Still lunch beside the bridge, trading the pub seat for a standing, noisy crowd.",
          },
        ],
      },
      {
        stopIndex: 4,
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
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Pale stone interior, soft footsteps, a low hum from the café below.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Soft afternoon light comes through the clear windows, even and white.",
            },
            summary:
              "A church on the corner of Trafalgar Square, open daily, with a calm nave to sit in while the streets outside are busy. Five minutes on foot from Covent Garden.",
            aesthetic: ["white plaster", "pale stone"],
            reason:
              "Still an afternoon pause near the piazza, trading the crowds for a quiet room.",
          },
          {
            name: "Shops along Neal Street",
            kind: "shop",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5139,
              lng: -0.1242,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "packed",
              texture: "Narrow pavement, shoppers three abreast, doorways open to heaters.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The street is narrow, so shopfront lights and decorations carry it once the sky dims.",
            },
            summary:
              "A narrow shopping street a few minutes from the piazza, packed on a Saturday afternoon. A busier walk than the arcades.",
            aesthetic: ["shopfronts", "festive lights"],
            reason:
              "Still Covent Garden at the same hour, trading the open piazza for a packed shopping street.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Neal's Yard",
            kind: "walk",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5143,
              lng: -0.1263,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture:
                "A small painted courtyard, a few people at outdoor tables, quiet apart from footsteps.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "A small courtyard with colour on every wall, lit by the last of the afternoon light.",
            },
            summary:
              "A painted courtyard a minute from Seven Dials, quieter than the junction at dusk. Stand there for a few minutes.",
            aesthetic: ["painted walls", "courtyard"],
            reason:
              "Still a short pause in Covent Garden, trading the junction for a quiet courtyard.",
          },
          {
            name: "Pubs around Seven Dials",
            kind: "bar",
            neighborhood: "Covent Garden",
            coordinates: {
              lat: 51.5139,
              lng: -0.1269,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Pints on the pavement, groups standing in the road, glasses clinking.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm lamplight from the windows carries the street once dusk comes.",
            },
            summary:
              "The corners of Seven Dials fill with Saturday drinkers by half past five, with pints in hand outside. A louder version of the same junction.",
            aesthetic: ["pub fronts", "lamplight"],
            reason:
              "Still the same junction at the same hour, trading the walk for a loud, crowded drink.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Noodles on Gerrard Street",
            kind: "food",
            neighborhood: "Chinatown",
            coordinates: {
              lat: 51.5118,
              lng: -0.1316,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "Soup bowls and rice dishes, quiet tables for two or three, lanterns overhead.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm room light behind the windows and lanterns outside, the same at any hour after dusk.",
            },
            summary:
              "A noodle-and-rice supper on the next street, with a table for the group and less of the shared-table noise. Same lanterns and a calmer room.",
            aesthetic: ["red lanterns", "plain tables"],
            reason:
              "Still Chinatown at the same hour, trading the shared dumpling feast for a quieter bowl.",
          },
          {
            name: "Street food on Brewer Street",
            kind: "food",
            neighborhood: "Soho",
            coordinates: {
              lat: 51.5115,
              lng: -0.1355,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Tables on the pavement, crowded doorways, music from every direction.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Street lamps and neon carry the street after dark.",
            },
            summary:
              "Soho's food streets are packed by half past six, with tables and queues out on the pavement. A louder supper two streets away.",
            aesthetic: ["neon", "pavement tables"],
            reason:
              "Still dinner a few streets from Chinatown, trading the shared table for a louder street.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Wine along Greek Street",
            kind: "bar",
            neighborhood: "Soho",
            coordinates: {
              lat: 51.5143,
              lng: -0.1312,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Small tables, low music, wine poured at the counter.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Low warm lamps behind the windows, steady all evening.",
            },
            summary:
              "Greek Street has wine bars with space for a group to sit and talk by the evening, quieter than the square. About three minutes on foot.",
            aesthetic: ["dark wood", "candlelight"],
            reason:
              "Still a Soho drink at the same hour, trading the crowded pavement for a seat and a quieter room.",
          },
          {
            name: "Pubs on Old Compton Street",
            kind: "bar",
            neighborhood: "Soho",
            coordinates: {
              lat: 51.5131,
              lng: -0.1313,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds on the pavement, music through open doors, packed bars.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Neon and string lights over the street after dark.",
            },
            summary:
              "Old Compton Street is full by eight on a Saturday, with bars open onto the pavement. A louder evening a few minutes from the square.",
            aesthetic: ["neon", "pavement crowds"],
            reason:
              "Still a Soho drink at the same hour, trading the square's pubs for a louder, packed street.",
          },
        ],
      },
    ],
  },
};
