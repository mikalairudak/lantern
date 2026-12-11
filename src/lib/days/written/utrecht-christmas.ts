import type { WrittenDay } from "./written-day";
import { UTRECHT_START_REQUEST } from "./quick-starts";

/**
 * Utrecht's Christmas season, as claude-sonnet-5-5 wrote it on 2026-12-11 under day-v11 with the
 * christmas rule (`EVAL_DAY_RULE`), for the start that offers it, from 19 December to 6 January
 * (generation 9a5f46f6-9ed8-4271-971a-6e2cd92522d2). Kept as written, so the start opens a day the
 * product really wrote, slips and all; the normalizer repairs what it repairs for any live day.
 */
export const UTRECHT_CHRISTMAS_DAY: WrittenDay = {
  request: { ...UTRECHT_START_REQUEST, date: "2026-12-20" },
  day: {
    assumptions: {
      travel: "on-foot",
      start: "slow",
      dinner: "early",
      end: "evening",
      company: null,
    },
    dek: "A slow Utrecht morning starts with coffee along the Oudegracht wharves, then the Domtoren square, the cloister garden behind the cathedral and the Wilhelminapark, with a canal-side lunch and an early dinner on the Oudegracht.",
    stops: [
      {
        startTime: "10:00",
        durationMinutes: 60,
        place: {
          name: "Coffee on the Oudegracht wharves",
          kind: "coffee",
          neighborhood: "Binnenstad",
          coordinates: {
            lat: 52.0818,
            lng: 5.1189,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Cups on saucers, bicycle bells on the quay above, the odd boat engine.",
          },
          light: {
            exposure: "covered",
            orientation: "none",
            bestWindow: "morning",
            note: "The wharf sits below street level, so the light comes in low off the water and stays soft through the morning.",
          },
          summary:
            "The wharf-level cellars along the canal serve coffee, hot chocolate and apple pie by mid-morning, with enough room for a family to settle in before the walking starts.",
          aesthetic: ["brick vaults", "canal water", "dark timber"],
        },
        dependsOn: ["company", "start"],
      },
      {
        startTime: "11:15",
        durationMinutes: 60,
        place: {
          name: "Domplein",
          kind: "architecture",
          neighborhood: "Binnenstad",
          coordinates: {
            lat: 52.0907,
            lng: 5.1214,
          },
          sensory: {
            energy: "balanced",
            acoustic: "murmur",
            crowd: "steady",
            texture: "Footsteps on brick, bicycles ticking past, the tower bells now and then.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The square is open to the sky, so the tower's shadow moves across the bricks and the tower face is lit best around midday.",
          },
          summary:
            "The Domtoren stands alone on the square where the cathedral nave once stood, and the open gap between tower and church is the thing to walk through. Kids can look up the whole height from the bottom.",
          aesthetic: ["gothic stone", "red brick"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "12:30",
        durationMinutes: 45,
        place: {
          name: "Kloostertuin van de Domkerk",
          kind: "garden",
          neighborhood: "Binnenstad",
          coordinates: {
            lat: 52.0905,
            lng: 5.1226,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Gravel underfoot, bare hedges, a bench each side of the cloister walk.",
          },
          light: {
            exposure: "open",
            orientation: "none",
            bestWindow: "midday",
            note: "The low winter sun reaches the cloister walk only around midday, and the garden is shade before and after.",
          },
          summary:
            "A small enclosed garden in the cloister beside the cathedral, with clipped hedges and a covered walk, and a quiet place to let the children run a little before lunch.",
          aesthetic: ["clipped hedges", "stone arcade"],
        },
        dependsOn: ["company"],
      },
      {
        startTime: "13:30",
        durationMinutes: 75,
        place: {
          name: "Pancakes along the Oudegracht",
          kind: "food",
          neighborhood: "Binnenstad",
          coordinates: {
            lat: 52.0888,
            lng: 5.1198,
          },
          sensory: {
            energy: "lively",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Plates clinking, families at long tables, the smell of butter and bacon.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "none",
            note: "Mostly indoors, so the hour hardly changes the light inside; the canal shows through the windows.",
          },
          summary:
            "The canal quays do pannenkoeken and stroopwafels through the middle of the day, thick pancakes with bacon, apple or syrup, which suits a table of mixed ages after a morning on foot.",
          aesthetic: ["canal brick", "wood tables"],
        },
        dependsOn: ["company", "travel"],
      },
      {
        startTime: "15:15",
        durationMinutes: 75,
        place: {
          name: "Wilhelminapark",
          kind: "garden",
          neighborhood: "Wilhelminapark",
          coordinates: {
            lat: 52.0875,
            lng: 5.1352,
          },
          sensory: {
            energy: "calm",
            acoustic: "hushed",
            crowd: "sparse",
            texture: "Wet leaves, a pond with ducks, a cyclist now and then on the path.",
          },
          light: {
            exposure: "dappled",
            orientation: "none",
            bestWindow: "afternoon",
            note: "The sun is already low here in the afternoon, and it comes through bare branches in long bars across the lawn.",
          },
          summary:
            "A landscaped park with a duck pond and open lawns, a ten-minute walk out of the old centre, where the afternoon light is low and gold on the grass and children can run.",
          aesthetic: ["bare trees", "pond", "lawn"],
        },
        dependsOn: ["company", "end"],
      },
      {
        startTime: "17:00",
        durationMinutes: 90,
        place: {
          name: "Dinner along Oudegracht",
          kind: "food",
          neighborhood: "Binnenstad",
          coordinates: {
            lat: 52.0858,
            lng: 5.1186,
          },
          sensory: {
            energy: "balanced",
            acoustic: "chatter",
            crowd: "busy",
            texture: "Warm rooms, steamed windows, canal lights on the water outside.",
          },
          light: {
            exposure: "interior",
            orientation: "none",
            bestWindow: "after-dark",
            note: "By dinner the canal is lit by strung lights and shopfronts, and the water doubles them.",
          },
          summary:
            "Early evening along the canal is when families sit down to Dutch plates like stew, fish and fries; the canal's holiday lights are on by the time you walk out.",
          aesthetic: ["canal lights", "warm timber"],
        },
        dependsOn: ["company", "dinner", "end"],
      },
    ],
    alternatives: [
      {
        stopIndex: 0,
        options: [
          {
            name: "Springhaver",
            kind: "walk",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0868,
              lng: 5.1215,
            },
            sensory: {
              energy: "calm",
              acoustic: "hushed",
              crowd: "sparse",
              texture: "Brick lane, a few cyclists, shutters going up.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The lane runs narrow between houses, so the morning light only reaches the upper walls.",
            },
            summary:
              "A quiet old street just off the canal for a slower start, with a couple of tea and coffee stops at the corners.",
            aesthetic: ["brick", "cobbles"],
            reason:
              "Shares the old-town brick and the morning hour, but trades the wharf cellars for a street with fewer people.",
          },
          {
            name: "Neude",
            kind: "coffee",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0933,
              lng: 5.1176,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Chairs scraping, bicycles, people crossing the open square.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "morning",
              note: "The square is wide open, so the low sun reaches its terraces from late morning.",
            },
            summary:
              "A wide square with several coffee stops around it, where families gather with hot chocolate and pastries.",
            aesthetic: ["brick", "open square"],
            reason:
              "Shares the coffee and the old-town setting, but trades the canal wharf for a busier open square.",
          },
        ],
      },
      {
        stopIndex: 1,
        options: [
          {
            name: "Pandhof van de Dom",
            kind: "garden",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0903,
              lng: 5.1222,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Stone arches, bare hedges, footsteps echoing.",
            },
            light: {
              exposure: "covered",
              orientation: "none",
              bestWindow: "midday",
              note: "The arcades keep the walk in shade, and the garden in the middle is lit only for a few midday hours.",
            },
            summary:
              "The cloister walk beside the cathedral, an enclosed arcade around a small garden that stays quiet at midday.",
            aesthetic: ["stone arcade", "clipped hedges"],
            reason:
              "Shares the cathedral setting, but trades the open square for a walled, silent cloister.",
          },
          {
            name: "Korte Jansstraat",
            kind: "shop",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0919,
              lng: 5.1202,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "busy",
              texture: "Shop doors, voices, bicycles squeezing past.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The street is narrow, so the sun reaches street level only around midday.",
            },
            summary:
              "A pedestrian street a few minutes from the tower with open cafés and food stalls that run through the holidays.",
            aesthetic: ["brick", "shopfronts"],
            reason:
              "Shares the old-town walk, but trades the open tower square for a busier shopping street.",
          },
        ],
      },
      {
        stopIndex: 2,
        options: [
          {
            name: "Museumlaan",
            kind: "walk",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0897,
              lng: 5.1235,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Wet gravel, a few birds, no traffic.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "midday",
              note: "Bare trees let the low midday sun through in patches.",
            },
            summary:
              "A short tree-lined path behind the cathedral where it is quiet and the children can walk ahead.",
            aesthetic: ["bare trees", "gravel"],
            reason:
              "Shares the quiet garden hour, but trades the walled cloister for an open tree-lined path.",
          },
          {
            name: "Lucas Bolwerk",
            kind: "walk",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0885,
              lng: 5.13,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "steady",
              texture: "Cyclists, dog walkers, children on scooters.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "midday",
              note: "The ring path is open to the south, so the low midday sun is on it for hours.",
            },
            summary:
              "A broad canal-side path with benches and open lawns, busy with families through the middle of the day.",
            aesthetic: ["canal", "bare trees"],
            reason:
              "Shares the green walk, but trades the cloister's quiet for a livelier path with more people.",
          },
        ],
      },
      {
        stopIndex: 3,
        options: [
          {
            name: "Soup and bread near Nobelstraat",
            kind: "food",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0865,
              lng: 5.1235,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Soft talk, spoons, a quiet side street.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Mostly indoors, so the hour hardly changes the light.",
            },
            summary:
              "A calmer side street where lunch is soup, sandwiches and tosti, quick and easy for children.",
            aesthetic: ["brick", "timber"],
            reason:
              "Shares the midday meal, but trades the pancake rush for plain soup and bread in a quieter street.",
          },
          {
            name: "Vredenburg",
            kind: "food",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0926,
              lng: 5.1147,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Voices, trays, doors opening and closing.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "none",
              note: "Mostly indoors, so the hour hardly changes the light.",
            },
            summary:
              "A busy square of casual food counters where a family can mix fries, noodles and pancakes in one table.",
            aesthetic: ["glass", "concrete"],
            reason:
              "Shares the midday meal, but trades the canal pancakes for a loud, crowded food court.",
          },
        ],
      },
      {
        stopIndex: 4,
        options: [
          {
            name: "Sonnenborgh Park",
            kind: "garden",
            neighborhood: "Wittevrouwen",
            coordinates: {
              lat: 52.0865,
              lng: 5.1292,
            },
            sensory: {
              energy: "reflective",
              acoustic: "silent",
              crowd: "empty",
              texture: "Gravel paths, a quiet moat, bare branches overhead.",
            },
            light: {
              exposure: "dappled",
              orientation: "none",
              bestWindow: "afternoon",
              note: "The low winter sun comes through bare trees in long, thin bands.",
            },
            summary:
              "A quiet old bastion park with moat water and gravel paths, calmer than the main park nearby.",
            aesthetic: ["moat", "bare trees"],
            reason:
              "Shares the afternoon park walk, but trades the big lawns and pond for a small, silent corner.",
          },
          {
            name: "Griftpark",
            kind: "garden",
            neighborhood: "Wittevrouwen",
            coordinates: {
              lat: 52.0959,
              lng: 5.1283,
            },
            sensory: {
              energy: "lively",
              acoustic: "chatter",
              crowd: "steady",
              texture: "Children on the play area, cyclists, dogs on the lawns.",
            },
            light: {
              exposure: "open",
              orientation: "none",
              bestWindow: "afternoon",
              note: "Open lawns catch the low afternoon sun until it drops behind the trees.",
            },
            summary: "A park with a play area and open lawns where families spend the afternoon.",
            aesthetic: ["lawn", "bare trees"],
            reason:
              "Shares the afternoon park walk, but trades the pond and quiet paths for a play area and more company.",
          },
        ],
      },
      {
        stopIndex: 5,
        options: [
          {
            name: "Soup and tea on Twijnstraat",
            kind: "coffee",
            neighborhood: "Binnenstad",
            coordinates: {
              lat: 52.0831,
              lng: 5.1203,
            },
            sensory: {
              energy: "calm",
              acoustic: "murmur",
              crowd: "sparse",
              texture: "Soft talk, tea cups, a few cyclists outside.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "The street lights come on after dark and light the shopfronts warmly.",
            },
            summary: "A quiet street where tea, soup and sandwiches make a lighter early supper.",
            aesthetic: ["brick", "warm timber"],
            reason:
              "Shares the early evening meal, but trades a full dinner for a lighter, quieter supper.",
          },
          {
            name: "Ledig Erf",
            kind: "bar",
            neighborhood: "Lombok",
            coordinates: {
              lat: 52.0893,
              lng: 5.1085,
            },
            sensory: {
              energy: "social",
              acoustic: "loud",
              crowd: "packed",
              texture: "Crowded tables, voices, steam on the windows.",
            },
            light: {
              exposure: "interior",
              orientation: "none",
              bestWindow: "after-dark",
              note: "Indoor light is warm and low after dark.",
            },
            summary:
              "A lively quarter of shared tables and plates, where the early evening fills with families and friends.",
            aesthetic: ["brick", "industrial"],
            reason:
              "Shares the evening meal, but trades the quiet canal for a louder, busier quarter.",
          },
        ],
      },
    ],
  },
};
