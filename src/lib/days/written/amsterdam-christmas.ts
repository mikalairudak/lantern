import type { WrittenDay } from "./written-day";
import { AMSTERDAM_REQUEST } from "./city-days";

/**
 * Amsterdam's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * f7110632-9633-41be-8fa0-682d5074ff91). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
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
    dek: "A slow Sunday that starts with coffee on the Jordaan's canals, crosses the Singel to the Begijnhof and the Spui, circles the Vondelpark pond after lunch, and ends with an early dinner in the Pijp.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on Westerstraat",
          kind: "coffee",
          neighborhood: "Jordaan",
          coordinates: {
            lat: 52.3776,
            lng: 4.8826,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Bicycle bells, cups on saucers, a slow Sunday street.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The street runs between low brick houses, so the morning sun reaches the pavement tables only in strips.",
          },
          summary:
            "Mid-morning is when the Jordaan's coffee corners fill with people reading, and the street is still quiet enough to take a table. Coffee, apple pie and toasted sandwiches are what most places pour and serve here at this hour.",
          aesthetic: ["brick", "painted wood", "canal-house"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 60,
        place: {
          name: "Prinsengracht canal walk",
          kind: "walk",
          neighborhood: "Jordaan",
          coordinates: {
            lat: 52.3791,
            lng: 4.8838,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Water lapping at moored boats, bicycles on cobbles, few voices.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "Low winter sun slants along the water and lights the house fronts on one side of the canal at a time.",
          },
          summary:
            "Walk the canal south past the Westerkerk, where the houseboats and tall narrow facades sit close to the water. Late morning on a Sunday the towpath is nearly empty, so a family can walk side by side.",
          aesthetic: ["brick", "dark water", "canal-house"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "12:30",
        durationMinutes: 45,
        place: {
          name: "Begijnhof",
          kind: "garden",
          neighborhood: "Centrum",
          coordinates: {
            lat: 52.3694,
            lng: 4.8897,
          },
          sensory: {
            energy: "reflective",
            acoustic: "silent",
            crowd: "sparse",
            texture: "Footsteps on stone, a closed courtyard, almost no sound from the street.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The courtyard is small and ringed by houses, so the winter sun reaches the lawn only around midday.",
          },
          summary:
            "A walled courtyard of small houses around a lawn, a few steps from the Spui and a world away from it. Midday is when the sun reaches the grass, and the residents' doors stay shut, so keep your voices low.",
          aesthetic: ["brick", "lawn", "gabled facades"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:45",
        durationMinutes: 75,
        place: {
          name: "Soup and pancakes on the Spui",
          kind: "food",
          neighborhood: "Centrum",
          coordinates: {
            lat: 52.3688,
            lng: 4.8893,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "steady",
            texture: "Cutlery, a steady hum from the square, steamed windows.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Windows face the square, so the room is lit by a flat grey daylight that changes little through the afternoon.",
          },
          summary:
            "Early afternoon is when families sit down for lunch around the Spui, and the kitchens here serve pea soup, pancakes and sandwiches. The cafés keep their kitchens open through the afternoon, so there is no rush.",
          aesthetic: ["warm wood", "brick"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:15",
        durationMinutes: 90,
        place: {
          name: "Vondelpark",
          kind: "garden",
          neighborhood: "Oud-Zuid",
          coordinates: {
            lat: 52.3579,
            lng: 4.8686,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Gravel paths, ducks on the pond, children on scooters.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The sun sits low in the afternoon and comes through bare branches, throwing long shadows across the paths and the water.",
          },
          summary:
            "A flat loop around the pond and the long lawns, with room for children to run. The afternoon is when families fill the paths, and the low light turns the bare trees and the water gold before the day starts to fade.",
          aesthetic: ["bare trees", "gravel", "pond"],
        },
        dependsOn: ["travel", "company"],
      },
      {
        startTime: "17:00",
        durationMinutes: 90,
        place: {
          name: "Dinner along Albert Cuypstraat",
          kind: "food",
          neighborhood: "De Pijp",
          coordinates: {
            lat: 52.356,
            lng: 4.8947,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Plates, voices, and shutters coming down on the market stalls.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The market stalls are packed away by evening, and the restaurant windows throw yellow light onto the street.",
          },
          summary:
            "The market stalls are closing and the kitchens along the street open for dinner, so five o'clock is early but easy to seat a family. The street's restaurants serve Surinamese rotis, Indonesian rijsttafel and Dutch stews.",
          aesthetic: ["brick", "warm lamps"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "18:45",
        durationMinutes: 45,
        place: {
          name: "Sarphatipark",
          kind: "garden",
          neighborhood: "De Pijp",
          coordinates: {
            lat: 52.3535,
            lng: 4.8962,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Wet gravel, a few dog walkers, the pond almost still.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Once the sky has gone dark, the park paths are lit by a few lamps and the surrounding windows.",
          },
          summary:
            "A short, quiet loop around the pond after dinner, before heading home. The paths are lit and nearly empty at this hour, which suits a family walking off a meal.",
          aesthetic: ["bare trees", "gravel", "pond"],
        },
        dependsOn: ["end", "travel"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Tea on Egelantiersgracht",
            kind: "coffee",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.379,
              lng: 4.8803,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Kettles, low voices, canal water outside the window.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "morning",
              note: "The windows face the canal, so the morning light reflects off the water onto the ceiling.",
            },
            summary:
              "A few doors along the canal serve tea and toast to people who are in no hurry. Sunday mid-morning is the quietest hour here.",
            aesthetic: ["dark wood", "canal-house"],
            reason:
              "The same Jordaan morning and coffee-house feel, but off the main street and quieter, trading the Westerstraat bustle for a canal-side table.",
          },
          {
            name: "Coffee on Haarlemmerstraat",
            kind: "coffee",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.383,
              lng: 4.89,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Espresso machines, shop doors, a steady stream of walkers.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "A wider street lets in more morning light, and the pavement tables catch it first.",
            },
            summary:
              "A longer, busier street of bakeries and coffee counters where Sunday brunch crowds gather by mid-morning. Coffee, pastries and eggs are the order here.",
            aesthetic: ["brick", "glass shopfronts"],
            reason:
              "The same coffee and pastry morning a short walk east, trading the quiet corner for a livelier street.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Egelantiersgracht",
            kind: "walk",
            neighborhood: "Jordaan",
            coordinates: {
              lat: 52.3787,
              lng: 4.8815,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Still water, a lone cyclist, shuttered doorways.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The canal is narrow, so the sun reaches only the upper facades until late morning.",
            },
            summary:
              "One of the narrowest and calmest canals in the quarter, with houseboats and almost no through traffic on a Sunday.",
            aesthetic: ["brick", "dark water"],
            reason:
              "The same canal walk through the Jordaan, on a narrower and emptier canal, trading the Westerkerk view for silence.",
          },
          {
            name: "Leidsestraat",
            kind: "walk",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3668,
              lng: 4.89,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Trams, shop doors, crowds on the pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The street is wide and the shop lights stay on all day, so the light is the same from morning to afternoon.",
            },
            summary:
              "A busy shopping street of lit windows and tram bells, a few minutes from the canals. The Sunday crowd is thickest here from midday.",
            aesthetic: ["glass", "brick"],
            reason:
              "A walk in the same part of town, trading the canal's calm for a crowd, trams and lit shop windows.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Oude Kerk",
            kind: "sacred",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3745,
              lng: 4.8987,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "sparse",
              texture: "Stone floors, echoing footsteps, a low hum from the organ.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "midday",
              note: "Daylight comes through tall windows and moves slowly across the floor, so the nave is lightest around midday.",
            },
            summary:
              "The city's oldest church is open on Sundays and stays quiet at midday, with a tall nave and a floor of worn gravestones.",
            aesthetic: ["stone", "wood vaulting"],
            reason:
              "The same stillness as the courtyard, indoors and a little farther east, trading the lawn for a high nave.",
          },
          {
            name: "Spui square",
            kind: "walk",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3691,
              lng: 4.8896,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Trams, bicycles, voices and cafe terraces.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The square is open to the sky, so midday sun reaches the middle while the edges stay in shade.",
            },
            summary:
              "The open square just outside the Begijnhof gate, where Sunday walkers and cafe terraces gather around midday.",
            aesthetic: ["cobbles", "brick"],
            reason:
              "The same corner of the centre, trading the courtyard's silence for the square's chatter.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Tea and cake on Singel",
            kind: "coffee",
            neighborhood: "Centrum",
            coordinates: {
              lat: 52.3703,
              lng: 4.8909,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Teaspoons, low talk, canal water outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Canal-facing windows bring in a soft, even light through the early afternoon.",
            },
            summary:
              "A quieter canal-side stretch for tea, cake and light sandwiches, a few minutes from the Spui.",
            aesthetic: ["warm wood", "canal-house"],
            reason:
              "The same lunch hour and setting near the Spui, trading the soup and pancakes for lighter tea-room fare in a calmer room.",
          },
          {
            name: "Food Hall in De Hallen",
            kind: "food",
            neighborhood: "Oud-West",
            coordinates: {
              lat: 52.3668,
              lng: 4.8683,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "busy",
              texture: "Clatter, many conversations, steam from open kitchens.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "A roofed hall lit the same all afternoon, so the hour makes little difference.",
            },
            summary:
              "A covered food hall of small stalls, a short tram ride from the centre, open for lunch on Sundays.",
            aesthetic: ["brick", "steel", "glass"],
            reason:
              "A meal at the same hour, trading the cafe table for a lively hall where each family member can choose a different stall.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Museumplein",
            kind: "walk",
            neighborhood: "Museumkwartier",
            coordinates: {
              lat: 52.3567,
              lng: 4.8812,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Open lawn, voices, bicycle bells.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "An open square with no tall trees, so the low afternoon sun reaches the whole lawn.",
            },
            summary:
              "An open lawn between the big museums, a short walk from the park, where families gather in the afternoon.",
            aesthetic: ["lawn", "brick"],
            reason:
              "The same afternoon outdoors and next to Vondelpark, trading the pond's quiet for an open lawn and more people.",
          },
          {
            name: "Vondelkerk",
            kind: "sacred",
            neighborhood: "Oud-Zuid",
            coordinates: {
              lat: 52.3582,
              lng: 4.873,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Tall brick walls and a quiet street at the park's edge.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The sun sets behind the park trees and lights the brick tower in the late afternoon.",
            },
            summary:
              "A brick church at the park's edge, best seen from outside in the afternoon light, with a quiet street around it.",
            aesthetic: ["brick", "tower"],
            reason:
              "A corner of the same park area, trading the paths and pond for a quiet street beside a church.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Pancakes on Sarphatistraat",
            kind: "food",
            neighborhood: "De Pijp",
            coordinates: {
              lat: 52.3569,
              lng: 4.905,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Plates, low conversation, a quiet street outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Warm lamps inside and street lights outside, so the room looks the same from dusk onward.",
            },
            summary:
              "A quieter street of pancake and soup kitchens that serve families early, with fewer crowds than the market street.",
            aesthetic: ["warm wood", "brick"],
            reason:
              "The same early family dinner in the same neighbourhood, trading the Albert Cuypstraat crowd for a calmer street.",
          },
          {
            name: "Bars along Ceintuurbaan",
            kind: "bar",
            neighborhood: "De Pijp",
            coordinates: {
              lat: 52.355,
              lng: 4.892,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "busy",
              texture: "Glasses, laughter, doors opening onto the street.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lit windows and street lamps give the street a warm glow in the evening.",
            },
            summary:
              "A busy stretch of Pijp bars where Sunday evening starts early, serving beer, jenever and bitterballen.",
            aesthetic: ["dark wood", "brick"],
            reason:
              "The same neighbourhood and hour, trading the sit-down dinner for a louder stretch of bars and bitterballen.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Hot chocolate on Sarphatipark",
            kind: "coffee",
            neighborhood: "De Pijp",
            coordinates: {
              lat: 52.354,
              lng: 4.8975,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "empty",
              texture: "Steam from cups, soft voices, a quiet corner by the park.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Lamplight inside and the dark park outside the window.",
            },
            summary:
              "A few warm rooms on the park's edge serve hot chocolate and tea to people finishing their Sunday.",
            aesthetic: ["warm wood", "lamplight"],
            reason:
              "The same quiet end to the day beside the park, trading the walk outdoors for a warm seat indoors.",
          },
          {
            name: "Ceintuurbaan",
            kind: "walk",
            neighborhood: "De Pijp",
            coordinates: {
              lat: 52.3552,
              lng: 4.8905,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Trams, lit windows, evening crowds on the pavement.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Shop windows and tram lights keep the street bright after dark.",
            },
            summary:
              "A wide, lit avenue where the evening crowd heads home or out, a short walk from the park.",
            aesthetic: ["brick", "glass"],
            reason:
              "The same neighbourhood and hour, trading the park's hush for a lit avenue with trams and people.",
          },
        ],
      },
    ],
  },
};
