import type { WrittenDay } from "./written-day";
import { BARCELONA_REQUEST } from "./city-days";

/**
 * Barcelona's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * c11a160b-9b99-41f6-91be-90b26f6b4d2f). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const BARCELONA_CHRISTMAS_DAY: WrittenDay = {
  request: { ...BARCELONA_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: null,
      end: "late",
      company: null,
    },
    dek: "A slow start with coffee in the Born, an afternoon between the Ciutadella palms and the Barceloneta seafront, vermouth in the Gothic Quarter lanes, then a late dinner and drinks in El Born that run past midnight.",
    stops: [
      {
        startTime: "10:30",
        durationMinutes: 60,
        place: {
          name: "Coffee on Passeig del Born",
          kind: "coffee",
          neighborhood: "El Born",
          coordinates: {
            lat: 41.3849,
            lng: 2.1824,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Cups on saucers, shutters going up, a stroller or two on the long paved promenade.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "morning",
            note: "The promenade is a long open strip, so mid-morning sun reaches the pavement between the buildings before the shade comes back along the sides.",
          },
          summary:
            "Cafés along the promenade pour coffee with croissants and toast with tomato from mid-morning, which suits a slow start before the lanes fill up.",
          aesthetic: ["pale stone", "wrought iron"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "11:45",
        durationMinutes: 75,
        place: {
          name: "Santa Maria del Mar",
          kind: "sacred",
          neighborhood: "El Born",
          coordinates: {
            lat: 41.3837,
            lng: 2.1818,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Footsteps on stone, a cough echoing, candles at the side chapels.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "midday",
            note: "Late morning light comes through the high stained glass and lays soft colour on the tall plain pillars; by evening it is dim.",
          },
          summary:
            "The church is open to visitors through the middle of the day, and the nave is wide and bare enough that a group of friends can spread out and still hear almost nothing.",
          aesthetic: ["bare stone", "stained glass"],
        },
        dependsOn: [],
      },
      {
        startTime: "13:15",
        durationMinutes: 105,
        place: {
          name: "Tapas along Carrer de Montcada",
          kind: "food",
          neighborhood: "El Born",
          coordinates: {
            lat: 41.3846,
            lng: 2.1812,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Plates set down on marble, orders called across the bar, narrow street full of voices.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "midday",
            note: "The street is narrow and deep, so the sun only reaches the pavement around midday and the rest of the hour is shade.",
          },
          summary:
            "At this hour the streets around Montcada serve patatas bravas, croquetas, pan con tomate and anchovies in small portions to share, with the lunch crowd filling every bar.",
          aesthetic: ["stone facades", "dark timber"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "15:30",
        durationMinutes: 90,
        place: {
          name: "Parc de la Ciutadella",
          kind: "garden",
          neighborhood: "La Ribera",
          coordinates: {
            lat: 41.3888,
            lng: 2.1873,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Gravel paths, a drum somewhere near the fountain, rowing boats knocking on the lake.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "Low afternoon sun comes sideways through the palms and plane trees, and the big cascade fountain catches it on the water.",
          },
          summary:
            "A flat, open park for walking off lunch with friends, with a lake, palms and the big fountain, and winter afternoons are mild enough to stay outside.",
          aesthetic: ["palm trees", "wrought iron", "gravel"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:15",
        durationMinutes: 75,
        place: {
          name: "Passeig Maritim de la Barceloneta",
          kind: "walk",
          neighborhood: "La Barceloneta",
          coordinates: {
            lat: 41.3786,
            lng: 2.1923,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Skateboards on tarmac, waves on the sand, bicycles ringing past on the wide promenade.",
          },
          light: {
            exposure: "open",
            orientation: "e",
            bestWindow: "sunset",
            note: "The seafront is fully open, so the last of the day's light turns the sand and the water gold before it drops behind the city.",
          },
          summary:
            "The flat promenade along the sand is the easy place for an hour of sea air as the day winds down, with the light low and the beach nearly empty of swimmers.",
          aesthetic: ["sand", "sea glass", "concrete"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "18:45",
        durationMinutes: 75,
        place: {
          name: "Vermouth in the Barri Gotic",
          kind: "bar",
          neighborhood: "Barri Gotic",
          coordinates: {
            lat: 41.3825,
            lng: 2.1769,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Glasses clinking, conversations spilling out into the lane, strings of lights overhead.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The lanes are narrow and lamp-lit, so after dark the warm lights hang over the stone and the street feels smaller and louder.",
          },
          summary:
            "Early evening is vermouth time in these lanes: a glass over ice with an orange slice and olives, drunk standing outside with whoever you are with.",
          aesthetic: ["old stone", "string lights", "dark timber"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "20:30",
        durationMinutes: 15,
        place: {
          name: "Placa Reial",
          kind: "walk",
          neighborhood: "Barri Gotic",
          coordinates: {
            lat: 41.3801,
            lng: 2.1757,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "busy",
            texture:
              "Voices bouncing off the arcades, a guitar somewhere, tables spilling into the open square.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the arcades and tall lamp posts light the square from the sides, and the palms stand in a warm yellow glow.",
          },
          summary:
            "A short pause in the arcaded square on the way east, which is full by this hour and gives the evening a first burst of noise before the late dinner.",
          aesthetic: ["arcades", "palm trees"],
        },
        dependsOn: ["end"],
      },
      {
        startTime: "21:30",
        durationMinutes: 150,
        place: {
          name: "Late dinner around Placa de les Olles",
          kind: "food",
          neighborhood: "El Born",
          coordinates: {
            lat: 41.3835,
            lng: 2.1834,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Plates landing on shared tables, laughter over the music, the street outside never fully empty.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the square is lit by shop signs and terrace lamps, with a warm glow under the awnings.",
          },
          summary:
            "Dinner here runs late: rice dishes, grilled fish and plates of jamon and croquetas fill the tables from half past nine, and the room stays loud through dessert and coffee.",
          aesthetic: ["warm timber", "stone"],
        },
        dependsOn: ["dinner", "company"],
      },
      {
        startTime: "00:15",
        durationMinutes: 105,
        place: {
          name: "Cocktails along Carrer dels Banys Vells",
          kind: "bar",
          neighborhood: "El Born",
          coordinates: {
            lat: 41.3842,
            lng: 2.1815,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Ice in shakers, a bass line through a doorway, a crowd out on the narrow pavement.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The narrow street is lit only by bar windows and a few lamps, so everything sits in low yellow light.",
          },
          summary:
            "After midnight the lane is where the night ends up: gin and tonics and cocktails with ice and fruit, served until the bars shut, with the crowd spilling into the street.",
          aesthetic: ["dark timber", "old stone"],
        },
        dependsOn: ["end", "company"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Plaça Sant Felip Neri",
            kind: "walk",
            neighborhood: "Barri Gòtic",
            coordinates: {
              lat: 41.3837,
              lng: 2.1763,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "A fountain, birds, footsteps on stone and little else.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The small walled square gets direct sun only for a short stretch at mid-morning, then falls back into shade.",
            },
            summary:
              "A small walled square a few streets west, quiet in the morning with a fountain and a few benches.",
            aesthetic: ["pale stone", "wrought iron"],
            reason:
              "It keeps the slow morning but swaps the coffee crowd for a quiet bench and a fountain.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Museu Picasso",
            kind: "museum",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3852,
              lng: 2.1809,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "busy",
              texture: "Low voices, shuffling in the courtyard, a guard's soft footstep.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The galleries are lit evenly inside, so the hour of the day hardly changes anything.",
            },
            summary:
              "A museum in the old palaces on the same street, with courtyards and cool rooms.",
            aesthetic: ["stone courtyards", "pale walls"],
            reason:
              "It shares the cool stone interior and the hour, but trades the open nave for rooms with other visitors.",
          },
          {
            name: "Mercat de Santa Caterina",
            kind: "market",
            neighborhood: "La Ribera",
            coordinates: {
              lat: 41.3864,
              lng: 2.1783,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Stall holders calling, crates set down, a rolling hum under the roof.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "morning",
              note: "Daylight comes through the long wavy roof, so the stalls are bright all morning and dimmer by afternoon.",
            },
            summary:
              "A covered market a short walk north, full of food stalls and shoppers in the late morning.",
            aesthetic: ["colored tile roof", "steel"],
            reason:
              "It keeps you in the Born at the same hour and trades the quiet nave for the noise of the stalls.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Plaça de Sant Agustí Vell",
            kind: "food",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3858,
              lng: 2.1796,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture:
                "Cutlery on tables, a handful of dogs, a small square with space between voices.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The small square is open to the sky, so the table-side pavement is in sun for most of the early afternoon.",
            },
            summary:
              "A quieter square a few streets north where lunch tables sit outside and the food is simple: croquetas, tortilla and a plate of cured ham.",
            aesthetic: ["pale stone", "terracotta"],
            reason:
              "It keeps the same small plates and the same hour but trades the noise of the street for a table in a small square.",
          },
          {
            name: "Bars along Carrer dels Banys Vells",
            kind: "bar",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3842,
              lng: 2.1815,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Glasses clinking, a loud lane, people standing in the doorways.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "The narrow lane sees direct sun only for a short time at midday, and is shaded the rest of the day.",
            },
            summary:
              "A lane just south where the bars serve vermouth and a tapa standing at the counter around the lunch hour.",
            aesthetic: ["dark timber", "stone"],
            reason:
              "It keeps the small plates, standing and shared, and trades the table for a louder, tighter bar.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Arc de Triomf promenade",
            kind: "walk",
            neighborhood: "La Ribera",
            coordinates: {
              lat: 41.3911,
              lng: 2.1806,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture:
                "Footsteps on a long paved avenue, skateboard wheels, trees along the sides.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The long avenue is open, so afternoon sun runs the whole length and the brick arch turns warm at the end.",
            },
            summary:
              "A wide paved avenue just north of the park, flat and easy, with palms and a brick arch at one end.",
            aesthetic: ["red brick", "palm trees"],
            reason:
              "It stays outdoors and flat but trades the lake and fountain for a straight, quieter avenue.",
          },
          {
            name: "Zoo de Barcelona",
            kind: "garden",
            neighborhood: "La Ribera",
            coordinates: {
              lat: 41.3877,
              lng: 2.1894,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Children's voices, bird calls, carts rolling on the paths.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Tall trees along the paths keep most of the afternoon sun broken into patches.",
            },
            summary:
              "The zoo sits inside the same park and is open through the afternoon, with plenty of paths between the animals.",
            aesthetic: ["tall trees", "gravel paths"],
            reason:
              "It shares the park and the afternoon but trades the open lawns for a busier, noisier visit.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Parc de la Barceloneta",
            kind: "garden",
            neighborhood: "La Barceloneta",
            coordinates: {
              lat: 41.3762,
              lng: 2.1936,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Wind in the trees, a few runners, sea sound in the distance.",
            },
            light: {
              exposure: "open",
              orientation: "e",
              bestWindow: "sunset",
              note: "The park is open to the water, so the low sun lights the grass and trees from the side near the end of the day.",
            },
            summary:
              "A small park next to the sand, with grass and benches, quieter than the promenade.",
            aesthetic: ["grass", "sea glass"],
            reason:
              "It stays by the sea at the same hour but trades the busy promenade for grass and benches.",
          },
          {
            name: "Port Vell Marina",
            kind: "walk",
            neighborhood: "La Barceloneta",
            coordinates: {
              lat: 41.3763,
              lng: 2.1827,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Halyards ringing on masts, voices along the wooden boardwalk.",
            },
            light: {
              exposure: "open",
              orientation: "s",
              bestWindow: "sunset",
              note: "The open water around the marina keeps the sky wide, and the boats pick up the low light at the end of the day.",
            },
            summary:
              "A boardwalk along the yachts on the other side of the neighbourhood, with more people out walking in the evening.",
            aesthetic: ["teak decking", "steel masts"],
            reason:
              "It keeps the sea and the hour but trades the long empty beach for a busier boardwalk.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Plaça Sant Jaume",
            kind: "walk",
            neighborhood: "Barri Gòtic",
            coordinates: {
              lat: 41.3825,
              lng: 2.1772,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Footsteps on a wide stone square, a few voices, pigeons.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the facades around the square are lit from below, which keeps the stone warm.",
            },
            summary:
              "The wide civic square nearby is calmer than the lanes at this hour, good for a slower start to the evening.",
            aesthetic: ["pale stone", "lit facades"],
            reason:
              "It shares the old stone setting and the hour but trades the vermouth for a pause in an open square.",
          },
          {
            name: "Cocktails along Carrer d'Escudellers",
            kind: "bar",
            neighborhood: "Barri Gòtic",
            coordinates: {
              lat: 41.379,
              lng: 2.1757,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture:
                "Music from open doors, bar staff shouting over the noise, crowds on the pavement.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street is lit by bar signs and lamps, and by evening the whole length glows.",
            },
            summary:
              "A louder street just south where cocktails and beer replace the vermouth and the crowd is younger.",
            aesthetic: ["neon signs", "dark timber"],
            reason:
              "It keeps a drink in the same quarter and hour but trades the vermouth lane for a louder street.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Plaça de Sant Jaume",
            kind: "walk",
            neighborhood: "Barri Gòtic",
            coordinates: {
              lat: 41.3825,
              lng: 2.1772,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Quiet voices, steps on the stone, an echo from the facades.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "After dark the facades are lit and the open square keeps the sky above.",
            },
            summary:
              "A quieter stone square close by where the evening can slow down a little before dinner.",
            aesthetic: ["pale stone", "lit facades"],
            reason: "It keeps the evening walk but trades the loud square for a wide, quiet one.",
          },
          {
            name: "Carrer d'Escudellers",
            kind: "bar",
            neighborhood: "Barri Gòtic",
            coordinates: {
              lat: 41.379,
              lng: 2.1757,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music from open doors, a crowd on the pavement, voices over each other.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street is lit by bar signs and lamps, so the whole length glows after dark.",
            },
            summary: "A louder street one block south, with open doors and a crowd already out.",
            aesthetic: ["neon signs", "dark timber"],
            reason:
              "It keeps the pause on the way east but trades the arcaded square for a livelier street.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Tapas around Placa de Sant Agustí Vell",
            kind: "food",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3858,
              lng: 2.1796,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Cutlery on plates, low voices, a small square with room between tables.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The small square is lit by lamps and windows, with a warm glow over the tables.",
            },
            summary:
              "A quieter square nearby where dinner is slower, with grilled fish, vegetables and rice, and room to talk.",
            aesthetic: ["pale stone", "terracotta"],
            reason:
              "It keeps the late dinner in the Born but trades the packed room for a calmer table.",
          },
          {
            name: "Carrer de l'Argenteria",
            kind: "food",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3835,
              lng: 2.1815,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music, orders called across counters, people queuing on the pavement.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street is lit by shop signs and bar windows, so the pavement glows warm after dark.",
            },
            summary:
              "A busier street a few steps south where late dinners run on tapas, grilled meat and wine.",
            aesthetic: ["dark timber", "stone"],
            reason:
              "It keeps the late dinner in the same quarter but trades the square for a louder street.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Plaça de Sant Agustí Vell",
            kind: "bar",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3858,
              lng: 2.1796,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Low voices, glasses on tables, a few people lingering in a small square.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The small square is lit by lamps and windows, so the light stays warm and low.",
            },
            summary:
              "A smaller square a few streets north where the last drinks of the night are slower and quieter.",
            aesthetic: ["pale stone", "terracotta"],
            reason:
              "It keeps a late drink in the Born but trades the packed lane for a calmer table.",
          },
          {
            name: "Carrer de l'Argenteria",
            kind: "bar",
            neighborhood: "El Born",
            coordinates: {
              lat: 41.3835,
              lng: 2.1815,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music, a crowd on the pavement, orders shouted over the bar.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street is lit by bar signs, so the pavement glows after dark.",
            },
            summary:
              "A louder street a short walk south where the bars stay open late and the crowd is bigger.",
            aesthetic: ["dark timber", "neon signs"],
            reason:
              "It keeps the night out in the same quarter but trades the narrow lane for a larger, noisier crowd.",
          },
        ],
      },
    ],
  },
};
