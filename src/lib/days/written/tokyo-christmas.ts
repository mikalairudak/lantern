import type { WrittenDay } from "./written-day";
import { TOKYO_REQUEST } from "./city-days";

/**
 * Tokyo's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for its own address, from 19 December to 6 January (generation
 * a13d2fd1-2f24-4097-9eee-9ce591f66e36). Kept as written, so the address opens a day the product
 * really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const TOKYO_CHRISTMAS_DAY: WrittenDay = {
  request: { ...TOKYO_REQUEST, date: "2026-12-19" },
  day: {
    assumptions: {
      travel: "transit",
      start: null,
      dinner: "early",
      end: "early",
      company: null,
    },
    dek: "An early start at the Asakusa temple gate before the lanes fill, a walk across the river, then the Shibuya crossing and an early izakaya street in Ebisu, home by eleven.",
    stops: [
      {
        startTime: "07:30",
        durationMinutes: 60,
        place: {
          name: "Coffee on Kaminarimon-dori",
          kind: "coffee",
          neighborhood: "Asakusa",
          coordinates: {
            lat: 35.7112,
            lng: 139.7959,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "sparse",
            texture: "Shutters rolling up, delivery carts, a few early walkers in coats.",
          },
          light: {
            exposure: "open",
            orientation: "e",
            bestWindow: "morning",
            note: "The street runs toward the river, so low sun comes down its length early and fades from the pavement by mid-morning.",
          },
          summary:
            "Most of the shops are still shut at this hour, so the street is quiet and coffee and a toasted sandwich are what is open before the temple fills.",
          aesthetic: ["wooden shopfronts", "painted shutters"],
        },
        dependsOn: ["start", "travel"],
      },
      {
        startTime: "08:45",
        durationMinutes: 75,
        place: {
          name: "Senso-ji",
          kind: "sacred",
          neighborhood: "Asakusa",
          coordinates: {
            lat: 35.7148,
            lng: 139.7967,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Coins in offering boxes, incense smoke, sandals and suitcase wheels on stone.",
          },
          light: {
            exposure: "open",
            orientation: "se",
            bestWindow: "morning",
            note: "Morning sun lights the front of the main hall and the red gate; by noon the light is flat and the courtyard is full.",
          },
          summary:
            "The grounds are open all day and cost nothing, and the Nakamise lane to the hall is far thinner before ten than it is an hour later.",
          aesthetic: ["vermilion lacquer", "dark timber"],
        },
        dependsOn: ["start"],
      },
      {
        startTime: "10:15",
        durationMinutes: 60,
        place: {
          name: "Sumida River Terrace",
          kind: "walk",
          neighborhood: "Asakusa",
          coordinates: {
            lat: 35.7106,
            lng: 139.8023,
          },
          sensory: {
            energy: "calm",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Wind off the water, joggers, ferries sounding their horns.",
          },
          light: {
            exposure: "open",
            orientation: "w",
            bestWindow: "midday",
            note: "Nothing shades the embankment, so the winter sun sits low and warm on your back through the middle of the day.",
          },
          summary:
            "A flat walk on the water after the crowded lane, with the Skytree standing up across the river and room to slow down.",
          aesthetic: ["concrete embankment", "steel bridges"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "11:45",
        durationMinutes: 75,
        place: {
          name: "Soba on Kappabashi-dori",
          kind: "food",
          neighborhood: "Kappabashi",
          coordinates: {
            lat: 35.7143,
            lng: 139.7885,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture:
              "Steam from kitchens, ceramic clinking, lunchtime orders called across counters.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "none",
            note: "Awnings shade most of the street, so the light stays even and soft whatever the hour.",
          },
          summary:
            "Hot soba and tempura are what the street's counters serve at lunchtime, on the street of kitchenware stores a short walk from the temple.",
          aesthetic: ["stainless steel", "noren curtains"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "13:45",
        durationMinutes: 90,
        place: {
          name: "Yoyogi Park",
          kind: "garden",
          neighborhood: "Yoyogi",
          coordinates: {
            lat: 35.671,
            lng: 139.6949,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Drums, dancers practising, dogs and gravel paths, bare ginkgo branches.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "Winter sun comes through the bare trees at a low angle in the afternoon, striping the paths with long shadows.",
          },
          summary:
            "On a Saturday afternoon the park fills with bands, dancers and picnickers, and it costs nothing and has no hours.",
          aesthetic: ["bare trees", "open lawn"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "15:45",
        durationMinutes: 75,
        place: {
          name: "Shibuya Crossing",
          kind: "viewpoint",
          neighborhood: "Shibuya",
          coordinates: {
            lat: 35.6595,
            lng: 139.7005,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture:
              "Crossing signals, screens playing ads overhead, thousands of footsteps at each change of light.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "afternoon",
            note: "Late-afternoon sun slants between the towers, then the screens and the holiday lights take over as it fades.",
          },
          summary:
            "The crossing is at its fullest on a Saturday afternoon, and the station side is where you see it from the street.",
          aesthetic: ["glass facades", "neon screens"],
        },
        dependsOn: ["travel"],
      },
      {
        startTime: "17:30",
        durationMinutes: 120,
        place: {
          name: "Yakitori along Ebisu Yokocho",
          kind: "food",
          neighborhood: "Ebisu",
          coordinates: {
            lat: 35.6469,
            lng: 139.7101,
          },
          sensory: {
            energy: "social",
            acoustic: "loud",
            crowd: "packed",
            texture: "Charcoal smoke, beer glasses, shoulders touching at shared counters.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "after-dark",
            note: "The lane is roofed and lit by lanterns and bulbs, so it glows the same at any hour after the light goes outside.",
          },
          summary:
            "The alley's counters fill early with skewers and draft beer, and at half past five a seat is still easy to find.",
          aesthetic: ["lanterns", "tight counters"],
        },
        dependsOn: ["dinner", "company", "end"],
      },
      {
        startTime: "19:45",
        durationMinutes: 90,
        place: {
          name: "Beer in Nonbei Yokocho",
          kind: "bar",
          neighborhood: "Shibuya",
          coordinates: {
            lat: 35.6586,
            lng: 139.7013,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Narrow stairs, a few stools to a room, low talk and glasses on wood.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "Each bar is lit by a single warm lamp, so the room looks the same as the night goes on.",
          },
          summary:
            "Tiny counter bars line the lane, each with a few stools, and by eight the doors are open and the lane is moving.",
          aesthetic: ["timber counters", "paper lanterns"],
        },
        dependsOn: ["end", "company"],
      },
      {
        startTime: "21:30",
        durationMinutes: 60,
        place: {
          name: "Omotesando Keyaki Avenue",
          kind: "walk",
          neighborhood: "Omotesando",
          coordinates: {
            lat: 35.6654,
            lng: 139.7123,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture:
              "Strings of lights in the zelkova trees, quiet pavements, people strolling with shopping bags.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "after-dark",
            note: "After dark the tree lights make a canopy along the whole avenue, brightest where the branches meet over the road.",
          },
          summary:
            "A last slow walk under the lit trees before the trains, easy on the feet after the bars.",
          aesthetic: ["zelkova trees", "string lights"],
        },
        dependsOn: ["end", "travel"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Asakusa Culture Tourist Information Center",
            kind: "viewpoint",
            neighborhood: "Asakusa",
            coordinates: {
              lat: 35.7101,
              lng: 139.7966,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Lift hum, wind on the rooftop, the temple roofs seen from above.",
            },
            light: {
              exposure: "open",
              orientation: "n",
              bestWindow: "morning",
              note: "The rooftop terrace has open sky and a clear morning view over the temple roofs.",
            },
            summary:
              "The rooftop terrace on the top floor looks across the temple and the Skytree and is free to enter.",
            aesthetic: ["timber latticework", "open terrace"],
            reason:
              "It stays in Asakusa at the same hour but swaps the street for a quiet roof with a view.",
          },
          {
            name: "Asakusa Nakamise-dori",
            kind: "market",
            neighborhood: "Asakusa",
            coordinates: {
              lat: 35.712,
              lng: 139.7966,
            },
            sensory: {
              energy: "social",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shop-clerks calling out, hot snacks, footsteps on stone.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Awnings keep the lane evenly lit and the light barely changes through the day.",
            },
            summary:
              "The lane of snack stalls leading to the temple is in full swing from mid-morning, with hot rice crackers and sweets.",
            aesthetic: ["painted awnings", "wooden stalls"],
            reason:
              "It keeps the same Asakusa street feel but trades a quiet coffee for a livelier, more crowded lane.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Asakusa Shrine",
            kind: "sacred",
            neighborhood: "Asakusa",
            coordinates: {
              lat: 35.7153,
              lng: 139.7978,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Raked gravel, a few visitors, no stalls.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "morning",
              note: "Trees around the small hall break the morning sun into patches on the path.",
            },
            summary:
              "A small shrine beside the main temple, much quieter at this hour, with a short path under the trees.",
            aesthetic: ["dark timber", "gravel paths"],
            reason:
              "It shares the temple grounds and the morning hour but trades the main hall's crowds for a quiet corner.",
          },
          {
            name: "Nakamise-dori to Hozomon",
            kind: "walk",
            neighborhood: "Asakusa",
            coordinates: {
              lat: 35.7121,
              lng: 139.7967,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Stalls selling crackers and sweets, shoulders touching, lanterns overhead.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Awnings and the big lantern keep the lane in shade.",
            },
            summary:
              "The stalls on the way to the temple are the busiest part of the day here, and sweets are sold from the counters.",
            aesthetic: ["red lanterns", "wooden stalls"],
            reason:
              "It stays on the same approach to the temple but trades quiet grounds for the loudest, busiest stretch.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Sumida Park",
            kind: "garden",
            neighborhood: "Mukojima",
            coordinates: {
              lat: 35.7129,
              lng: 139.8031,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Bare cherry trees, gravel paths, the river lapping below.",
            },
            light: {
              exposure: "dappled",
              orientation: "w",
              bestWindow: "midday",
              note: "Bare branches let the low winter sun reach the paths for most of the day.",
            },
            summary:
              "A quiet riverbank park with a gravel path, set just across the bridge from the terrace.",
            aesthetic: ["bare trees", "gravel paths"],
            reason:
              "It keeps the river walk but trades the busy embankment for a quieter, planted stretch.",
          },
          {
            name: "Tokyo Mizube Cruise Pier",
            kind: "walk",
            neighborhood: "Asakusa",
            coordinates: {
              lat: 35.7087,
              lng: 139.7992,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Boat engines, tour-guide announcements, people queuing for tickets.",
            },
            light: {
              exposure: "open",
              orientation: "w",
              bestWindow: "midday",
              note: "The pier is open to the sky and the water throws light back at midday.",
            },
            summary:
              "The riverside pier is where the water buses leave, with lots of boarding and ticket queues along the edge.",
            aesthetic: ["steel pontoon", "glass shelters"],
            reason:
              "It stays on the same river but trades a calm stroll for a busier pier with boats coming and going.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Tea on Kappabashi-dori",
            kind: "coffee",
            neighborhood: "Kappabashi",
            coordinates: {
              lat: 35.7138,
              lng: 139.7882,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Teapots clinking, soft talk, a few tables in a long room.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "The rooms are lit evenly and the hour makes little difference.",
            },
            summary:
              "Green tea and a light snack along the kitchenware street at lunchtime, where it is calmer than the soba counters.",
            aesthetic: ["pale wood", "ceramic cups"],
            reason:
              "It stays on the same street at lunchtime but trades a busy noodle counter for a quiet tea table.",
          },
          {
            name: "Ramen on Kappabashi-dori",
            kind: "food",
            neighborhood: "Kappabashi",
            coordinates: {
              lat: 35.7146,
              lng: 139.7888,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Slurping, kitchen shouts, queues out the door.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Awnings and kitchen lights keep the light even.",
            },
            summary:
              "Ramen counters on the same street fill up fast at noon, and lines form along the pavement.",
            aesthetic: ["steel counters", "noren curtains"],
            reason:
              "It keeps the lunch street but trades a seated bowl of soba for the packed ramen counters.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Meiji Jingu Inner Garden",
            kind: "garden",
            neighborhood: "Yoyogi",
            coordinates: {
              lat: 35.6764,
              lng: 139.6993,
            },
            sensory: {
              energy: "reflective",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Gravel, tall trees, a still pond and few voices.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Tall evergreens keep the paths in soft shade and the light slow.",
            },
            summary:
              "A quiet garden of ponds and paths a short walk from the park, calmer than the lawns.",
            aesthetic: ["tall cedars", "gravel paths"],
            reason:
              "It stays in the same forested corner but trades the park's noise for still paths.",
          },
          {
            name: "Takeshita-dori",
            kind: "shop",
            neighborhood: "Harajuku",
            coordinates: {
              lat: 35.6702,
              lng: 139.7031,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Pop music from shopfronts, crepe stands, a dense crowd.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "none",
              note: "Signs and awnings shade the lane, so it reads the same at any hour.",
            },
            summary: "The narrow lane next to the park is at its fullest on a Saturday afternoon.",
            aesthetic: ["neon signs", "painted shopfronts"],
            reason:
              "It stays beside Yoyogi Park but trades open lawns for the crowded shopping lane.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Shibuya Sky Observation Deck",
            kind: "viewpoint",
            neighborhood: "Shibuya",
            coordinates: {
              lat: 35.6584,
              lng: 139.7022,
            },
            sensory: {
              energy: "balanced",
              acoustic: "murmur",
              crowd: "steady",
              texture: "Wind on the roof, camera shutters, lift hum.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "sunset",
              note: "The roof is open to the sky and the light changes as it fades over the city.",
            },
            summary:
              "The rooftop deck looks straight down on the crossing, with a ticket needed in advance.",
            aesthetic: ["glass balustrades", "open roof"],
            reason:
              "It keeps the crossing in view but trades the pavement crowd for a roof above it.",
          },
          {
            name: "Center Gai",
            kind: "walk",
            neighborhood: "Shibuya",
            coordinates: {
              lat: 35.6595,
              lng: 139.6985,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music from every doorway, crowds, arcade lights.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Signs light the street more than the sky does as the afternoon fades.",
            },
            summary:
              "The pedestrian street off the crossing is packed on a Saturday afternoon and stays lit late.",
            aesthetic: ["neon signs", "arcade lights"],
            reason: "It keeps the same Shibuya energy but trades the crossing for a louder street.",
          },
        ],
      },
      {
        stopIndex: 6,
        options: [
          {
            name: "Tea and sweets near Ebisu Garden Place",
            kind: "coffee",
            neighborhood: "Ebisu",
            coordinates: {
              lat: 35.6425,
              lng: 139.7135,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Soft chatter, a plaza, warm cups.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The plaza is lit by holiday lights and windows after dusk.",
            },
            summary:
              "A quieter plaza close to the yokocho with places for tea and sweets before heading home.",
            aesthetic: ["glass facades", "stone paving"],
            reason:
              "It stays in Ebisu at dinner time but trades the packed lane for a quiet plaza.",
          },
          {
            name: "Izakaya on Shibuya Yokocho",
            kind: "food",
            neighborhood: "Shibuya",
            coordinates: {
              lat: 35.6601,
              lng: 139.7036,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Grill smoke, shouted orders, shoulder-to-shoulder tables.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The lane is lit by signs and bulbs after the sky has gone dark.",
            },
            summary:
              "A lane of izakaya serving grilled skewers and beer, louder and more crowded than Ebisu.",
            aesthetic: ["lanterns", "tight counters"],
            reason:
              "It keeps the skewers and beer but trades Ebisu's alley for a louder, busier lane.",
          },
        ],
      },
      {
        stopIndex: 7,
        options: [
          {
            name: "Sake in Ebisu Yokocho back lanes",
            kind: "bar",
            neighborhood: "Ebisu",
            coordinates: {
              lat: 35.6471,
              lng: 139.7098,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Low talk, a few stools, sake poured slowly.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Rooms are lit by one warm lamp each.",
            },
            summary:
              "A few small sake counters in the quieter lanes behind the main alley, easy to get a seat at eight.",
            aesthetic: ["timber counters", "paper lanterns"],
            reason:
              "It keeps the small-counter drinking but trades the busy Shibuya lane for a quiet back street.",
          },
          {
            name: "Beer on Dogenzaka",
            kind: "bar",
            neighborhood: "Shibuya",
            coordinates: {
              lat: 35.6583,
              lng: 139.6991,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Music from doorways, crowds on the hill, beer in plastic cups.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Signs and shopfronts light the hill after dark.",
            },
            summary:
              "The hill above the crossing has bars on both sides and is at its busiest on a Saturday night.",
            aesthetic: ["neon signs", "glass facades"],
            reason:
              "It stays in Shibuya at the same hour but trades a tiny lane for a louder hill.",
          },
        ],
      },
      {
        stopIndex: 8,
        options: [
          {
            name: "Aoyama Cemetery Path",
            kind: "walk",
            neighborhood: "Aoyama",
            coordinates: {
              lat: 35.6666,
              lng: 139.7231,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Gravel underfoot, bare branches, almost no one.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Street lamps along the path leave the trees dark overhead.",
            },
            summary:
              "A quiet tree-lined path a short walk from the avenue, nearly empty at this hour.",
            aesthetic: ["bare trees", "gravel paths"],
            reason:
              "It keeps the lit-tree walk but trades the shop-lined avenue for an empty path.",
          },
          {
            name: "Omotesando Hills",
            kind: "shop",
            neighborhood: "Omotesando",
            coordinates: {
              lat: 35.6666,
              lng: 139.7122,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Escalators, shop lights, steady footsteps.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Bright interior lighting keeps it the same at any hour.",
            },
            summary:
              "The indoor ramp of shops on the avenue is open late and busy on a Saturday night.",
            aesthetic: ["concrete ramps", "glass atrium"],
            reason:
              "It stays on the same avenue at the same hour but trades the tree-lined street for a lit indoor ramp.",
          },
        ],
      },
    ],
  },
};
