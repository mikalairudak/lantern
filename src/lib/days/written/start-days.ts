import { normalizeDay } from "@/lib/normalizer/normalize";
import type { WrittenDay } from "./written-day";
import { writtenChecksOf } from "./checks";
import { christmasChecksOf } from "./christmas-checks";
import type { WrittenSeason } from "./seasons";
import { BOLOGNA_START_DAY } from "./bologna";
import { KANAZAWA_START_DAY } from "./kanazawa";
import { MADRID_START_DAY } from "./madrid";
import { NAFPLIO_START_DAY } from "./nafplio";
import { PORTO_START_DAY } from "./porto";
import { UTRECHT_START_DAY } from "./utrecht";
import {
  AMSTERDAM_REQUEST,
  BARCELONA_REQUEST,
  NEW_YORK_REQUEST,
  ROME_REQUEST,
  TOKYO_REQUEST,
} from "./city-days";
import { AMSTERDAM_DAY } from "./amsterdam";
import { BARCELONA_DAY } from "./barcelona";
import { LONDON_DAY } from "./london";
import { NEW_YORK_DAY } from "./new-york";
import { PARIS_DAY } from "./paris";
import { ROME_DAY } from "./rome";
import { SEOUL_DAY } from "./seoul";
import { TOKYO_DAY } from "./tokyo";
import { AMSTERDAM_CHRISTMAS_DAY } from "./amsterdam-christmas";
import { BARCELONA_CHRISTMAS_DAY } from "./barcelona-christmas";
import { BOLOGNA_CHRISTMAS_DAY } from "./bologna-christmas";
import { KANAZAWA_CHRISTMAS_DAY } from "./kanazawa-christmas";
import { LONDON_CHRISTMAS_DAY } from "./london-christmas";
import { MADRID_CHRISTMAS_DAY } from "./madrid-christmas";
import { NAFPLIO_CHRISTMAS_DAY } from "./nafplio-christmas";
import { NEW_YORK_CHRISTMAS_DAY } from "./new-york-christmas";
import { PARIS_CHRISTMAS_DAY } from "./paris-christmas";
import { PORTO_CHRISTMAS_DAY } from "./porto-christmas";
import { ROME_CHRISTMAS_DAY } from "./rome-christmas";
import { SEOUL_CHRISTMAS_DAY } from "./seoul-christmas";
import { TOKYO_CHRISTMAS_DAY } from "./tokyo-christmas";
import { UTRECHT_CHRISTMAS_DAY } from "./utrecht-christmas";

/**
 * A written day as it streams: with the end Lantern assumed said as the one its hours keep,
 * as the normalizer says it once the day lands (`withAssumedEndFitted`). Kept as written, Porto
 * and Utrecht, which assumed "home by eleven" and end at 20:00, would write "home by eleven"
 * into the headline and change it to "home by eight" as the day landed.
 */
function streamedAsLanded(written: WrittenDay): WrittenDay {
  const normalized = normalizeDay(written.request, written.day);
  const end = normalized.ok ? normalized.itinerary.facts.end : null;
  if (end?.source !== "assumed" || end.value === written.day.assumptions.end) return written;
  const assumptions = { ...written.day.assumptions, end: end.value };
  return { ...written, day: { ...written.day, assumptions } };
}

/**
 * The present days' last date before the holidays, and the dates their Christmas days answer
 * (`docs/decisions.md`, "A city's written day has a Christmas season"). From the day after, each
 * city shows its present day again.
 */
const PRESENT_THROUGH = "2026-12-18";
const CHRISTMAS_FROM = "2026-12-19";
const CHRISTMAS_THROUGH = "2027-01-06";
const AFTER_CHRISTMAS = "2027-01-07";
/** Kanazawa's present day stops holding its light after 5 December, so its holidays begin then. */
const KANAZAWA_PRESENT_THROUGH = "2026-12-05";
const KANAZAWA_CHRISTMAS_FROM = "2026-12-06";

/** The dates a city's seasons change on, where they are not every city's. */
interface SeasonDates {
  presentThrough: string;
  christmasFrom: string;
}

const HOLIDAY_DATES: SeasonDates = {
  presentThrough: PRESENT_THROUGH,
  christmasFrom: CHRISTMAS_FROM,
};

/**
 * A city's three seasons, its days as they stream: its present day from `from`, its Christmas
 * day over the holidays, and its present day again, open-ended, as the season that began last
 * answers every date after it anyway (`seasonOn`). How long that day holds is worked out by code
 * (`freshUntil`), never written down. The present day is one object in both its seasons, so a
 * list of the days a city serves holds it once (`WRITTEN_DAYS`).
 */
function seasonsOf(
  from: string,
  present: WrittenDay,
  christmas: WrittenDay,
  { presentThrough, christmasFrom }: SeasonDates = HOLIDAY_DATES,
): readonly WrittenSeason[] {
  const city = present.request.city;
  const day = streamedAsLanded(present);
  const checks = writtenChecksOf(city);
  return [
    { from, through: presentThrough, written: day, checks },
    {
      from: christmasFrom,
      through: CHRISTMAS_THROUGH,
      written: streamedAsLanded(christmas),
      checks: christmasChecksOf(city),
    },
    { from: AFTER_CHRISTMAS, through: null, written: day, checks },
  ];
}

/**
 * Each start's seasons, in the order of `QUICK_STARTS`, oldest first, none overlapping. Every
 * season of a city keeps the start's words and weekday, which a page reads without the day's
 * text, and its first stop begins at or after the start's first hour; the first season is the
 * start's own request. `start-days.test.ts` holds each.
 */
export const START_SEASONS: readonly (readonly WrittenSeason[])[] = [
  seasonsOf("2026-11-07", BOLOGNA_START_DAY, BOLOGNA_CHRISTMAS_DAY),
  seasonsOf("2026-11-15", PORTO_START_DAY, PORTO_CHRISTMAS_DAY),
  seasonsOf("2026-11-07", KANAZAWA_START_DAY, KANAZAWA_CHRISTMAS_DAY, {
    presentThrough: KANAZAWA_PRESENT_THROUGH,
    christmasFrom: KANAZAWA_CHRISTMAS_FROM,
  }),
  seasonsOf("2026-11-15", MADRID_START_DAY, MADRID_CHRISTMAS_DAY),
  seasonsOf("2026-11-08", UTRECHT_START_DAY, UTRECHT_CHRISTMAS_DAY),
  seasonsOf("2026-11-07", NAFPLIO_START_DAY, NAFPLIO_CHRISTMAS_DAY),
];

/**
 * The city days' seasons, in the order of `CITY_DAYS`, each city's first from the first date its
 * page showed a day on, held by the same tests as the starts'. Paris's, Seoul's and London's
 * requests name the Saturday a week after that first date, so their first seasons begin a week
 * before the date each names.
 */
export const CITY_SEASONS: readonly (readonly WrittenSeason[])[] = [
  seasonsOf("2026-11-15", PARIS_DAY, PARIS_CHRISTMAS_DAY),
  seasonsOf(TOKYO_REQUEST.date, TOKYO_DAY, TOKYO_CHRISTMAS_DAY),
  seasonsOf(ROME_REQUEST.date, ROME_DAY, ROME_CHRISTMAS_DAY),
  seasonsOf(NEW_YORK_REQUEST.date, NEW_YORK_DAY, NEW_YORK_CHRISTMAS_DAY),
  seasonsOf(AMSTERDAM_REQUEST.date, AMSTERDAM_DAY, AMSTERDAM_CHRISTMAS_DAY),
  seasonsOf(BARCELONA_REQUEST.date, BARCELONA_DAY, BARCELONA_CHRISTMAS_DAY),
  seasonsOf("2026-11-13", SEOUL_DAY, SEOUL_CHRISTMAS_DAY),
  seasonsOf("2026-11-14", LONDON_DAY, LONDON_CHRISTMAS_DAY),
];

/** The starts' days in their first season, each on the start's own request, in the starts' order. */
export const START_DAYS: readonly WrittenDay[] = START_SEASONS.map((seasons) => {
  const [first] = seasons;
  if (first === undefined) throw new Error("A start has no season");
  return first.written;
});
