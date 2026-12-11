import type { WrittenDay } from "./written-day";
import { NEW_YORK_REQUEST } from "./city-days";

/**
 * New York's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * 8dfec598-cb49-473a-b6a0-235c8061f8a5). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const NEW_YORK_CHRISTMAS_DAY: WrittenDay = {
  request: { ...NEW_YORK_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: "late",
      end: null,
      company: null,
    },
    dek: "A slow Saturday that starts with coffee in the West Village, crosses Washington Square to Union Square and Madison Square Park, climbs to the High Line at dusk, then eats late and drinks into the night around the Lower East Side.",
    stops: [
      {
        startTime: "10:30",
        durationMinutes: 60,
        place: {
          name: "Coffee on Bleecker Street",
          kind: "coffee",
          neighborhood: "West Village",
          coordinates: {
            lat: 40.7312,
            lng: -74.0027,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Espresso machines, brownstone stoops, dogs tied outside, a steady line at the counters.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "Low winter sun slides down the cross streets in the morning and leaves the stoops in shade by lunch.",
          },
          summary:
            "Most of the corner counters here open early, so by half past ten the first rush has thinned and you can find a seat for espresso and a pastry before the day fills up.",
          aesthetic: ["brownstone brick", "iron railings"],
        },
        dependsOn: ["start", "travel"],
      },
      {
        startTime: "11:45",
        durationMinutes: 60,
        place: {
          name: "Washington Square Park",
          kind: "walk",
          neighborhood: "Greenwich Village",
          coordinates: {
            lat: 40.7308,
            lng: -73.9973,
          },
          sensory: {
            energy: "social",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Buskers by the fountain, chess tables, skateboards on pavement, dogs in the run.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "midday",
            note: "Bare branches let the low midday sun reach the paths, so the fountain plaza is the warmest place to stand.",
          },
          summary:
            "The park is open every day and the late-morning crowd is at its liveliest around the fountain, with musicians setting up and the chess players already at their tables.",
          aesthetic: ["white marble arch", "bare plane trees"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:15",
        durationMinutes: 75,
        place: {
          name: "Slices and Sandwiches along University Place",
          kind: "food",
          neighborhood: "Greenwich Village",
          coordinates: {
            lat: 40.7338,
            lng: -73.9946,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Pizza ovens, paper plates, folding doors open to the sidewalk.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The avenue runs north to south, so the winter sun reaches the pavement at midday and the side streets stay shaded.",
          },
          summary:
            "A New York lunch hour means a fast slice or a sandwich eaten standing or at a narrow counter, and the stretch runs steadily until mid-afternoon.",
          aesthetic: ["tile counters", "steamed windows"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "14:45",
        durationMinutes: 75,
        place: {
          name: "Union Square Park",
          kind: "walk",
          neighborhood: "Union Square",
          coordinates: {
            lat: 40.7359,
            lng: -73.9906,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Steps full of people, drummers, subway rumble underfoot, pigeons on the pavement.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The sun sits low and warm on the south steps in the afternoon, and the buildings around the square start to pick up its colour.",
          },
          summary:
            "The square is open every day and the afternoon is when the steps fill with people sitting in the low sun, which makes it a good place to slow down between two longer walks.",
          aesthetic: ["stone steps", "bare trees"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "16:15",
        durationMinutes: 60,
        place: {
          name: "Madison Square Park",
          kind: "garden",
          neighborhood: "Flatiron",
          coordinates: {
            lat: 40.7424,
            lng: -73.9879,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Gravel paths, benches in the open, a dog run, traffic muffled by the trees.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "sunset",
            note: "As the sun drops the Flatiron Building catches the last light on its stone while the park lamps come on along the paths.",
          },
          summary:
            "By late afternoon the tower around the park starts to glow and the paths turn from daytime strolling to people walking home through the lamplight.",
          aesthetic: ["gravel paths", "limestone tower"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:30",
        durationMinutes: 90,
        place: {
          name: "The High Line",
          kind: "walk",
          neighborhood: "Chelsea",
          coordinates: {
            lat: 40.7424,
            lng: -74.0068,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Boards underfoot, wind off the river, benches facing the avenue, lights coming on in the towers.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "sunset",
            note: "The elevated walkway faces the river, so the sky behind the buildings changes colour first, then the windows light up as it darkens.",
          },
          summary:
            "The park above the street is open every evening, and walking its length as the light changes gives the whole city a different colour from the day's earlier stops.",
          aesthetic: ["timber boards", "steel rails", "planted beds"],
        },
        dependsOn: ["end", "company", "travel"],
      },
      {
        startTime: "21:15",
        durationMinutes: 120,
        place: {
          name: "Late Dinners along Orchard Street",
          kind: "food",
          neighborhood: "Lower East Side",
          coordinates: {
            lat: 40.7192,
            lng: -73.9897,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Narrow rooms, doors propped open, music from the next room, a line outside on weekends.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The street runs on streetlamps and window glow after dark, with warm light spilling onto the pavement from every door.",
          },
          summary:
            "Most kitchens on this street are still serving after nine, so a table for two at this hour fits the late end of the evening and the people around you are just starting theirs.",
          aesthetic: ["exposed brick", "warm lamplight"],
        },
        dependsOn: ["dinner", "company", "end"],
      },
      {
        startTime: "23:30",
        durationMinutes: 75,
        place: {
          name: "Cocktails on Ludlow Street",
          kind: "bar",
          neighborhood: "Lower East Side",
          coordinates: {
            lat: 40.7201,
            lng: -73.9884,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Bass through the walls, doors opening onto the street, a mix of smokers and queues on the pavement.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Neon signs and red bulbs on the street light the faces coming and going after dark.",
          },
          summary:
            "By half past eleven on a Saturday the rooms along the street are full and the music has come up, so the last drink of the day happens in the middle of the crowd.",
          aesthetic: ["neon signs", "dark wood"],
        },
        dependsOn: ["end", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Tea and Pastries on Jane Street",
            kind: "coffee",
            neighborhood: "West Village",
            coordinates: {
              lat: 40.7378,
              lng: -74.0069,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Quiet side street, a few tables by the window, paper bags and low voices.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "morning",
              note: "Low sun comes through the front windows in the morning and warms the tables by the glass.",
            },
            summary:
              "A quieter block of the same neighbourhood where the first cups of the day are drunk in near silence.",
            aesthetic: ["brick walls", "wooden tables"],
            reason:
              "Same neighbourhood and morning hour, but a small side street with fewer people than the Bleecker corners.",
          },
          {
            name: "Coffee along Bedford Street",
            kind: "coffee",
            neighborhood: "West Village",
            coordinates: {
              lat: 40.7314,
              lng: -74.0043,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "packed",
              texture:
                "Queues out the door, takeaway cups in hand, strollers and dogs on the narrow pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The narrow street holds low morning sun on one side of the pavement only.",
            },
            summary:
              "A busier run of counters where the line is part of the morning and everyone leaves with a cup in hand.",
            aesthetic: ["painted brick", "brass fittings"],
            reason:
              "Shares the coffee and the neighbourhood, but trades a seat for a faster, more crowded pavement.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Judson Memorial Church",
            kind: "sacred",
            neighborhood: "Greenwich Village",
            coordinates: {
              lat: 40.7314,
              lng: -73.9987,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Stone steps, a heavy door, cool air and low footsteps inside.",
            },
            light: {
              exposure: "interior",
              orientation: "s",
              bestWindow: "midday",
              note: "Daylight comes through the tall windows and lays pale patches across the pews at midday.",
            },
            summary:
              "A church on the south edge of the square where the noise of the park drops away once you step inside.",
            aesthetic: ["stained glass", "pale stone"],
            reason:
              "Faces the same square at the same hour, but trades the buskers for a quiet room.",
          },
          {
            name: "Washington Square Arch and Fountain Plaza",
            kind: "architecture",
            neighborhood: "Greenwich Village",
            coordinates: {
              lat: 40.7312,
              lng: -73.9971,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Drumming, a crowd three deep around the performers, camera flashes.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The marble catches the midday sun and throws it back across the plaza.",
            },
            summary:
              "The busiest corner of the same park, where the performers and the crowd pull the whole square toward the fountain.",
            aesthetic: ["white marble", "wet stone"],
            reason:
              "Same park and hour, but trades the walking paths for the loudest spot in the square.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Bakeries and Soup along East 9th Street",
            kind: "food",
            neighborhood: "East Village",
            coordinates: {
              lat: 40.7312,
              lng: -73.9893,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Small counters, steamed windows, soup in paper cups, tables for two.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "midday",
              note: "The street is lined with low buildings, so the midday sun reaches the shopfronts.",
            },
            summary:
              "A quieter block a few minutes east where lunch is a bowl of soup or a loaf from a counter.",
            aesthetic: ["tile floors", "small shopfronts"],
            reason:
              "Same lunch hour and a short walk away, but a smaller room and a slower pace than the slice counters.",
          },
          {
            name: "Burgers and Beer on Third Avenue",
            kind: "food",
            neighborhood: "East Village",
            coordinates: {
              lat: 40.7326,
              lng: -73.9871,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Televisions over the bar, plates on wooden tables, a loud lunch crowd.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Mostly artificial light, so the hour matters less than the crowd.",
            },
            summary: "A louder block where lunch comes with a beer and a game on the screen.",
            aesthetic: ["dark wood", "brass taps"],
            reason: "Same lunch hour within a short walk, but a sit-down meal with a louder room.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Grace Church",
            kind: "sacred",
            neighborhood: "East Village",
            coordinates: {
              lat: 40.7326,
              lng: -73.9921,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Cool stone, echoing steps, a few people sitting still.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Afternoon light comes through the coloured glass and moves slowly across the floor.",
            },
            summary: "A church a few blocks south of the square where the afternoon goes quiet.",
            aesthetic: ["grey stone", "stained glass"],
            reason:
              "A short walk from the square at the same hour, but trades the crowd for a quiet room.",
          },
          {
            name: "Union Square Greenmarket Edge",
            kind: "walk",
            neighborhood: "Union Square",
            coordinates: {
              lat: 40.7367,
              lng: -73.9904,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Crowds on the north side, voices carrying across the paving, bikes locked to every rail.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The north side of the square gets low sun on its pavement in the afternoon.",
            },
            summary: "The busiest edge of the same square where the afternoon crowd is thickest.",
            aesthetic: ["paving stones", "iron rails"],
            reason:
              "Same square and hour, but the busiest side trades a seat on the steps for the crowd.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Eataly Plaza Edge",
            kind: "walk",
            neighborhood: "Flatiron",
            coordinates: {
              lat: 40.7418,
              lng: -73.9897,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Crowds crossing the plaza, cars, a constant flow of people toward the building.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The plaza gets a last slice of low sun before the towers cast their shadow.",
            },
            summary:
              "The busy corner of the same neighbourhood where the late-afternoon flow of people is strongest.",
            aesthetic: ["glass facades", "paving stones"],
            reason:
              "Same neighbourhood and hour, but a busier corner without the park's gravel paths.",
          },
          {
            name: "Madison Avenue Church Garden",
            kind: "garden",
            neighborhood: "Flatiron",
            coordinates: {
              lat: 40.7442,
              lng: -73.9858,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A small walled garden, bare branches, a few benches, traffic far off.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Low sun comes through the bare branches and lays long shadows across the benches.",
            },
            summary: "A small quieter garden a few blocks away where the afternoon is slower.",
            aesthetic: ["bare branches", "stone walls"],
            reason: "Same neighbourhood and hour, but a smaller, quieter space than the main park.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Chelsea Waterside Park",
            kind: "walk",
            neighborhood: "Chelsea",
            coordinates: {
              lat: 40.7478,
              lng: -74.0087,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Wind off the river, a few joggers, benches facing the water.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "sunset",
              note: "Open to the river, so the sky changes colour first over the water as the sun goes down.",
            },
            summary:
              "A quieter path by the river where the same sunset plays out without the crowds on the elevated walkway.",
            aesthetic: ["open water", "paved paths"],
            reason:
              "Same westward view and hour, but trades the walkway's crowd for the river's wind.",
          },
          {
            name: "Chelsea Market Passage",
            kind: "market",
            neighborhood: "Chelsea",
            coordinates: {
              lat: 40.7424,
              lng: -74.0061,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowded corridors, steam, voices echoing off brick, strollers and bags.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Lit by shopfronts and lamps, so the hour matters little.",
            },
            summary:
              "A covered passage by the High Line entrance where the early evening crowd moves slowly through.",
            aesthetic: ["exposed brick", "iron beams"],
            reason: "Right beside the walkway at the same hour, but indoors and much louder.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Dumplings and Noodles on Eldridge Street",
            kind: "food",
            neighborhood: "Lower East Side",
            coordinates: {
              lat: 40.7185,
              lng: -73.9915,
            },
            sensory: {
              energy: "balanced",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Steam, shared tables, plates passed along, a quieter street than Orchard.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Window glow and a few streetlamps light the narrow street after dark.",
            },
            summary:
              "A calmer street a few steps away where late dinners are noodles and dumplings at shared tables.",
            aesthetic: ["steel counters", "warm lamplight"],
            reason: "Same neighbourhood and late hour, but a smaller street with a quieter room.",
          },
          {
            name: "Late Tapas and Wine on Rivington Street",
            kind: "food",
            neighborhood: "Lower East Side",
            coordinates: {
              lat: 40.7206,
              lng: -73.9879,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Crowded tables, wine glasses, music from the bar, people standing at the door.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Low warm light from the windows and a string of bulbs over the doors.",
            },
            summary: "A louder street where late dinner runs into the bar crowd.",
            aesthetic: ["dark wood", "string lights"],
            reason: "Same neighbourhood and hour, but a louder, more crowded street.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Wine Bars on Stanton Street",
            kind: "bar",
            neighborhood: "Lower East Side",
            coordinates: {
              lat: 40.7208,
              lng: -73.9871,
            },
            sensory: {
              energy: "balanced",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Low lamps, small tables, glasses clinking, music at conversation level.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Candles and low lamps give the rooms a warm glow after dark.",
            },
            summary:
              "A quieter block a few steps away where the last drink of the night comes with a conversation.",
            aesthetic: ["candlelight", "dark wood"],
            reason: "Same neighbourhood and hour, but a quieter street where you can talk.",
          },
          {
            name: "Late Bars along Rivington Street",
            kind: "bar",
            neighborhood: "Lower East Side",
            coordinates: {
              lat: 40.7205,
              lng: -73.9885,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowds in the doorways, loud music, bartenders working fast.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Coloured bulbs and neon over the doors light the pavement after dark.",
            },
            summary: "A loud strip next door where the night is at its busiest after eleven.",
            aesthetic: ["neon signs", "black walls"],
            reason: "Same neighbourhood and hour, but louder and more crowded than Ludlow Street.",
          },
        ],
      },
    ],
  },
};
