import { describe, expect, it } from "vitest";
import { LISBON_REQUEST } from "@/lib/fixtures/curated/requests";
import { daySlugOf } from "../address";
import { writtenChecksOf } from "./checks";
import { INDEX_REQUESTS, LONDON_REQUEST } from "./city-days";
import {
  normalizedDayOf,
  normalizedDayOn,
  shownWrittenDayAt,
  WRITTEN_DAYS,
  WRITTEN_SEASONS,
  writtenDayAt,
  servedSeasonsOf,
  writtenDayNameOf,
  writtenSeasonsAt,
  writtenDayFor,
  writtenDayOn,
} from "./days";
import { firstStartOf, WRITTEN_REQUESTS } from "./requests";
import { firstSeasonOf } from "./seasons";
import { shownDateOf } from "./shown-date";
import { writtenVersionOf } from "./version";

describe("the written days", () => {
  it("list each day a city serves once, a day that comes back after another season too", () => {
    const everySeason = WRITTEN_SEASONS.flat().map(({ written }) => written);
    expect(new Set(WRITTEN_DAYS)).toEqual(new Set(everySeason));
    expect(new Set(WRITTEN_DAYS).size).toBe(WRITTEN_DAYS.length);
    expect(everySeason.length).toBeGreaterThan(WRITTEN_DAYS.length);
  });

  it("are named by their city, and a later season's by its date too, so no two read alike", () => {
    const [present, christmas] = writtenSeasonsAt("paris")!;
    expect(writtenDayNameOf(present!.written)).toBe("Paris");
    expect(writtenDayNameOf(christmas!.written)).toBe("Paris, 2026-12-20");
    const names = WRITTEN_DAYS.map(writtenDayNameOf);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("the seasons a server serves", () => {
  const cities = WRITTEN_SEASONS;

  it("are every city's, as written, unless the server is told otherwise", () => {
    expect(servedSeasonsOf(cities, undefined)).toBe(cities);
    expect(servedSeasonsOf(cities, "every")).toBe(cities);
  });

  it("are each city's first alone, open-ended, for the e2e server, whose specs name its places", () => {
    const first = servedSeasonsOf(cities, "first");
    expect(first).toHaveLength(cities.length);
    first.forEach((seasons, index) => {
      const [only, ...rest] = seasons;
      expect(rest).toEqual([]);
      expect(only?.written).toBe(cities[index]![0]!.written);
      expect(only?.from).toBe(cities[index]![0]!.from);
      expect(only?.through).toBeNull();
    });
  });
});

describe("writtenDayAt", () => {
  it("knows each day's first place as its stream will say it, so its sun is the stream's", () => {
    // The page passes it to the day before the stream: a place moved by the normalizer
    // would say one sunrise in the page's HTML and another once the first stop came.
    for (const written of WRITTEN_DAYS) {
      expect(normalizedDayOf(written).itinerary.stops[0]?.primary.coordinates).toEqual(
        written.day.stops[0]?.place.coordinates,
      );
    }
  });

  it("has the fourteenth written day, London's, at its own address and outside the index", () => {
    expect(WRITTEN_REQUESTS).toHaveLength(14);
    expect(writtenDayAt("london")?.request).toEqual(LONDON_REQUEST);
    expect(INDEX_REQUESTS).toHaveLength(8);
    expect(INDEX_REQUESTS).not.toContain(LONDON_REQUEST);
  });

  it("has no day at a city Lantern has not written, nor at a city spelled as asked", () => {
    expect(writtenDayAt("vienna")).toBeNull();
    expect(writtenDayAt(LISBON_REQUEST.city)).toBeNull();
  });
});

// A Wednesday, a Saturday morning before and after each first stop, and a Sunday night.
const INSTANTS = [
  "2026-11-11T12:00:00Z",
  "2026-11-14T00:00:00Z",
  "2026-11-14T08:00:00Z",
  "2026-11-15T22:00:00Z",
].map((instant) => new Date(instant));

const FIRST_DAYS = WRITTEN_SEASONS.map((seasons) => firstSeasonOf(seasons).written);

describe.each(WRITTEN_REQUESTS.map((request, index) => [request, FIRST_DAYS[index]!] as const))(
  "the written day in $city, in November, its first season",
  (request, start) => {
    const slug = daySlugOf(request);

    it.each(INSTANTS)("is drawn at %s from its first season", (now) => {
      const date = shownDateOf(request, firstStartOf(request), now);
      expect(shownWrittenDayAt(slug, now)).toEqual({
        ...normalizedDayOn(start, date),
        // The version the page worked out from the day on its own date.
        version: writtenVersionOf(writtenDayAt(slug)!.itinerary),
        checks: writtenChecksOf(request.city),
      });
    });

    it.each(INSTANTS)(
      "plays from the route and is re-planned at %s from its first season's file",
      (now) => {
        const date = shownDateOf(request, firstStartOf(request), now);
        expect(writtenDayFor({ ...request, date }, now)).toBe(start);
        expect(writtenDayOn(slug, date, now)).toEqual(normalizedDayOn(start, date));
      },
    );
  },
);
