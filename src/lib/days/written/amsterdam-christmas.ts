import type { WrittenDay } from "./written-day";
import { AMSTERDAM_REQUEST } from "./city-days";

/**
 * Amsterdam's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas-closures rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January
 * (generation b2156d17-2970-4def-bffe-42cafde4dcfa). Kept as written, so the address opens a day
 * the product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const AMSTERDAM_CHRISTMAS_DAY: WrittenDay = {
  request: { ...AMSTERDAM_REQUEST, date: "2026-12-20" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: null,
      dinner: "early",
      end: "evening",
      company: null,
    },
    dek: "A slow Sunday in the western canal belt: coffee along the Prinsengracht, a walk through the Jordaan's lanes, the Begijnhof courtyard, and an early dinner in the Nine Streets before an evening along the Herengracht.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Prinsengracht",
          kind: "coffee",
          neighborhood: "Jordaan",
          coordinates: {
            lat: 52.3745,
            lng: 4.8838,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Bicycle bells on the quay, cups clinking behind steamed windows, a slow Sunday queue.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "morning",
            note: "Low winter sun reaches the canal side of the street by mid-morning; the far side stays in shade until later.",
          },
          summary:
            "On a Sunday the street fills slowly, so ten o'clock is an easy time to get a table with the children. Expect coffee, hot chocolate and apple pie, the usual winter order along the canal.",
          aesthetic: ["brick canal houses", "dark timber"],
        },
        dependsOn: ["start", "company"],
      },
      {
        startTime: "11:15",
        durationMinutes: 90,
        place: {
          name: "Jordaan lanes",
          kind: "walk",
          neighborhood: "Jordaan",
          coordinates: {
            lat: 52.3733,
            lng: 4.8832,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Narrow lanes, bike chains ticking past, small courtyards and the occasional church bell.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The lanes are narrow, so direct sun only reaches the cobbles around midday; before and after, the light is soft and even.",
          },
          summary:
            "A loop through the quiet side streets between Prinsengracht and Egelantiersgracht, where Sunday means few people and lit windows with trees and lights in them. Easy for children and slow enough to stop at the bridges.",
          aesthetic: ["brick facades", "canal bridges"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "13:00",
        durationMinutes: 60,
        place: {
          name: "Soup and sandwiches in the Nine Streets",
          kind: "food",
          neighborhood: "De Negen Straatjes",
          coordinates: {
            lat: 52.3698,
            lng: 4.8885,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Steamed windows, warm bread, coats piled on chairbacks.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Rooms are lit from inside at this hour, so the light is the same whichever table you get.",
          },
          summary:
            "Lunchtime on the cross streets between the canals brings soup, bread and cheese toasties, the plain warm food the city eats in December. Go at one, before the Sunday crowd fills the tables.",
          aesthetic: ["warm timber", "brick"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "14:30",
        durationMinutes: 45,
        place: {
          name: "Begijnhof",
          kind: "garden",
          neighborhood: "Centrum",
          coordinates: {
            lat: 52.3695,
            lng: 4.8899,
          },
          sensory: {
            energy: "reflective",
            acoustic: "silent",
            crowd: "sparse",
            texture:
              "A closed courtyard, gravel underfoot, almost no sound once the gate shuts behind you.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The sun sits low over the roofs in the afternoon and lights the upper walls while the lawn stays in shade.",
          },
          summary:
            "The courtyard is open every day and costs nothing, and a Sunday afternoon is quiet inside the gate after the noise of the street. Read the signs at the entrance and keep voices low.",
          aesthetic: ["brick almshouses", "lawn"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:45",
        durationMinutes: 75,
        place: {
          name: "Herengracht canal walk",
          kind: "walk",
          neighborhood: "Grachtengordel",
          coordinates: {
            lat: 52.3703,
            lng: 4.8918,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture:
              "Wide quay, bare trees, bicycles leaning on railings, water slapping the stone.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "sunset",
            note: "The canal is wide, so the sky stays open overhead and the colour in it changes quickly as the day closes.",
          },
          summary:
            "The wide stretch of the Herengracht gives a long straight walk with room for the children to run ahead. In the late afternoon the house windows start to light up one by one, and you can look into the rooms as you pass.",
          aesthetic: ["canal houses", "bare trees"],
        },
        dependsOn: ["travel", "end"],
      },
      {
        startTime: "17:15",
        durationMinutes: 90,
        place: {
          name: "Stamppot on Reestraat",
          kind: "food",
          neighborhood: "De Negen Straatjes",
          coordinates: {
            lat: 52.3711,
            lng: 4.8872,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Wooden tables, candles in jars, plates arriving hot and heavy.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "By this hour it is lamplight and candles in the rooms, warm and low.",
          },
          summary:
            "Dinner at five fits a family and an early night. The street serves stamppot, pea soup and sausage, the heavy Dutch winter plates that suit a cold evening, and the rooms are quiet enough to talk.",
          aesthetic: ["candlelight", "dark timber"],
        },
        dependsOn: ["dinner", "end", "company"],
      },
      {
        startTime: "18:45",
        durationMinutes: 45,
        place: {
          name: "Westerkerk and the Prinsengracht by night",
          kind: "walk",
          neighborhood: "Jordaan",
          coordinates: {
            lat: 52.3747,
            lng: 4.884,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Lit bridges, bells from the tower, wet cobbles and almost no traffic.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the bridges and house fronts are lit from below and the canal doubles them in the water.",
          },
          summary:
            "End where the day began, with the canal side lit for the evening. The walk back along the water is short, flat and quiet on a Sunday, and the tower bell is the last sound before the hotel.",
          aesthetic: ["lit bridges", "brick"],
        },
        dependsOn: ["travel", "end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Coffee on Egelantiersgracht",
            kind: "coffee",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3763,
              lng: 4.8808,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A short canal with few bikes, quiet cups and low voices.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "The short canal catches the low sun late in the morning and stays calm and even until then.",
            },
            summary:
              "A quieter canal a few minutes away, where Sunday coffee comes with a seat by the window and almost no queue.",
            aesthetic: ["brick", "dark timber"],
            reason:
              "Same neighbourhood and the same coffee and pastries, but a shorter street with far fewer people.",
          },
          {
            name: "Coffee on Haarlemmerstraat",
            kind: "coffee",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3808,
              lng: 4.8884,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shop windows lit early, trams passing, a steady Sunday crowd.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "A straight street with the sun low at the end of it, so the light comes in flat and bright through the windows.",
            },
            summary:
              "A longer street of coffee and baked things with more people and more noise, good if the children want to watch the crowd.",
            aesthetic: ["brick facades", "shopfronts"],
            reason:
              "Same coffee and pastries, a few minutes' walk away, with a busier street and more going on.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Noorderkerk square",
            kind: "garden",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3808,
              lng: 4.8884,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "An open square, a church wall, pigeons and the odd bicycle.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The square is open to the sky, so the low sun reaches the paving through the middle of the day.",
            },
            summary:
              "A single open square at the top of the Jordaan, quieter than the lanes and good for a short stop with the children.",
            aesthetic: ["brick church", "cobbles"],
            reason:
              "Same neighbourhood and the same slow walking pace, but one still square instead of a loop of lanes.",
          },
          {
            name: "Negen Straatjes shopping lanes",
            kind: "walk",
            neighborhood: "De Negen Straatjes",
            coordinates: {
              lat: 52.3703,
              lng: 4.8858,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Lit windows, bicycles on every rail, voices along the pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The short cross streets let the sun in only around midday, otherwise the light is even.",
            },
            summary:
              "The cross streets between the canals are livelier on a Sunday, with window displays and more people to watch.",
            aesthetic: ["brick facades", "shopfronts"],
            reason:
              "Same canal-belt streets and the same walking pace, with more people and more to look at.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Soup on Prinsengracht near Berenstraat",
            kind: "food",
            neighborhood: "De Negen Straatjes",
            coordinates: {
              lat: 52.3718,
              lng: 4.8851,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Low voices, bowls and spoons, a quiet table by the canal.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Rooms are lit from inside at midday, so the light does not change from table to table.",
            },
            summary:
              "A calmer corner on the canal side for a warm lunch of soup and bread when the cross streets are full.",
            aesthetic: ["brick", "warm timber"],
            reason:
              "The same soup and bread at the same hour, on the canal side where it is quieter.",
          },
          {
            name: "Cheese toasties on Reestraat",
            kind: "food",
            neighborhood: "De Negen Straatjes",
            coordinates: {
              lat: 52.3711,
              lng: 4.8872,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Tight tables, steam on the glass, a queue at the counter.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Interior light all day, so the hour makes no difference to the room.",
            },
            summary:
              "A busier street of quick toasties and soup, with more noise and a faster turnover of tables.",
            aesthetic: ["brick", "timber"],
            reason:
              "The same plain warm lunch a few minutes away, with a louder street and quicker service.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Westerkerk",
            kind: "sacred",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3752,
              lng: 4.884,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "sparse",
              texture: "Stone floor, long echo, low light from the high windows.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Daylight comes in high through the windows and falls on the pews in the afternoon.",
            },
            summary:
              "A church open to visitors on Sundays outside service times, quiet inside and tall enough to look up in.",
            aesthetic: ["pale stone", "timber pews"],
            reason:
              "Same stillness as the courtyard, indoors and out of the cold, though the space is larger and more echoing.",
          },
          {
            name: "Spui square",
            kind: "walk",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3686,
              lng: 4.8899,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Tram bells, voices at the cafe tables, people crossing the square.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "An open square, so the low afternoon sun reaches most of the paving.",
            },
            summary:
              "The square beside the Begijnhof gate is livelier, with trams, people and cafe tables outside.",
            aesthetic: ["cobbles", "brick"],
            reason:
              "Right outside the Begijnhof gate, with the noise and movement the courtyard leaves out.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Keizersgracht quay",
            kind: "walk",
            neighborhood: "Grachtengordel",
            coordinates: {
              lat: 52.3727,
              lng: 4.8856,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "A quiet quay, bare trees, water and not much else.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The sky is open over the canal and the colour in it changes slowly through the afternoon.",
            },
            summary:
              "The next canal over is quieter on a Sunday, a long flat walk with almost no one on it.",
            aesthetic: ["canal houses", "bare trees"],
            reason:
              "The same canal-side walk one street over, with fewer people and less to look at.",
          },
          {
            name: "Reguliersgracht and Thorbeckeplein",
            kind: "walk",
            neighborhood: "Grachtengordel",
            coordinates: {
              lat: 52.3667,
              lng: 4.8975,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture:
                "Bridges lit early, bar terraces with heaters, people out for the afternoon.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The seven bridges line up along the water, so the low light runs down the canal in the late afternoon.",
            },
            summary:
              "A canal with a row of bridges and a busy square beside it, more people about and more lit windows.",
            aesthetic: ["canal bridges", "brick"],
            reason:
              "Another canal walk at the same hour, with more people and more activity along it.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Pea soup on Prinsengracht",
            kind: "food",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3745,
              lng: 4.8838,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Quiet room, candles, spoons on bowls.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm lamplight only, the same through the evening.",
            },
            summary:
              "A quieter early dinner of pea soup and bread along the canal, lighter than a full plate of stamppot.",
            aesthetic: ["candlelight", "timber"],
            reason: "The same Dutch winter food at the same hour, lighter and in a calmer room.",
          },
          {
            name: "Pancakes on Leidsestraat",
            kind: "food",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3665,
              lng: 4.8875,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Big tables, noisy children, trams passing outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Bright indoor light all evening, the same at every table.",
            },
            summary:
              "A louder street where families eat pancakes early, with more noise and a quick table turn.",
            aesthetic: ["bright interiors", "timber"],
            reason:
              "An early family dinner a short walk away, with sweet and savoury pancakes in a busier room.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Prinsengracht quay near Westerkerk",
            kind: "walk",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3752,
              lng: 4.8838,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Dark water, lit bridges, nothing but the bell.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lit bridges and house fronts are doubled in the dark water.",
            },
            summary:
              "A shorter and quieter stretch of the same canal, ending the day with almost no one around.",
            aesthetic: ["lit bridges", "brick"],
            reason: "The same lit canal, a shorter stretch with fewer people.",
          },
          {
            name: "Leidseplein",
            kind: "walk",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3644,
              lng: 4.8826,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Trams, street performers, crowds under lit signs.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Signs and shop windows light the square from every side after dark.",
            },
            summary:
              "The busiest square nearby, lit all evening, for a family who want a last look at the crowd before bed.",
            aesthetic: ["neon signs", "cobbles"],
            reason: "A short walk from the canal, trading its quiet for crowds and light.",
          },
        ],
      },
    ],
  },
};
