import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { KANAZAWA_START_DAY } from "@/lib/days/written/kanazawa";
import { KANAZAWA_START_REQUEST } from "@/lib/days/written/quick-starts";
import { answerDayRequest } from "@/lib/stream/answer-day-request";
import { dayText } from "@/lib/stream/simulate-day-stream";
import { Day } from "./day";
import { THE_DAY_IS_WRITTEN } from "./day-stage-header";
import { STATUS_STANDS_MS } from "./notice-status";
import { SHOW_WHOLE_DAY } from "./foot-line";
import { SEEN_DAY_HEADER } from "@/lib/days/written/version";
import { isSeen, markSeen, seenKeyAt, seenKeyOf } from "./seen-days";
import { writtenDayAt } from "@/lib/days/written/days";
import { writtenVersionOf } from "@/lib/days/written/version";

const ORIGIN = "http://lantern.test";
/** Large deltas and no pauses, so a day streams in a few frames. */
const QUICK = { deltaChars: 64 };
const DAY_TIMEOUT = { timeout: 5000 };
/** Past the silence after which a wait says the day is being written, under reduced motion. */
const WAIT_SAID_MS = 1500;
const KANAZAWA = writtenDayAt("kanazawa")!;
const WRITTEN = {
  itinerary: KANAZAWA.itinerary,
  version: writtenVersionOf(KANAZAWA.itinerary),
  checks: {},
};
const KEY = seenKeyOf("kanazawa", WRITTEN.version);

/** jsdom has no layout, so a box reports a laptop's size. */
class FixedSizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe(): void {
    const entry = { contentRect: { width: 448, height: 640 } };
    this.callback([entry as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
  unobserve(): void {}
  disconnect(): void {}
}

/** The visitor asks for reduced motion, as the e2e run does: only the stream takes time. */
function reducedMotion(query: string): MediaQueryList {
  return {
    matches: query.includes("reduce"),
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  };
}

/**
 * The route answers each day at once, or after `held.delayMs`, or, while `held.isOn`, as far as
 * its stops and no further.
 */
const held = { isOn: false, delayMs: 0 };
const fetchDay = vi.fn(async (path: string, init: RequestInit) => {
  if (held.isOn && String(path).endsWith("/api/day")) return heldPlayResponse();
  if (held.delayMs > 0) await new Promise((resolve) => setTimeout(resolve, held.delayMs));
  return answerDayRequest(new Request(new URL(path, ORIGIN), init), QUICK);
});

/**
 * Kanazawa's day as the route plays it, its stops written and its versions never coming, so the
 * play stays under way until the test is over.
 */
function heldPlayResponse(): Response {
  const text = dayText(KANAZAWA_START_DAY.day);
  const stopsWritten = text.indexOf('"alternatives"');
  const encoder = new TextEncoder();
  const delta = (part: string) =>
    encoder.encode(`data: ${JSON.stringify({ type: "text-delta", id: "day", delta: part })}\n\n`);
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(delta(text.slice(0, stopsWritten)));
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
}

beforeAll(() => {
  vi.stubGlobal("ResizeObserver", FixedSizeObserver);
  vi.stubGlobal("matchMedia", reducedMotion);
  vi.stubGlobal("fetch", fetchDay);
  vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
  Element.prototype.scrollIntoView = () => undefined;
});
afterEach(() => {
  localStorage.clear();
  fetchDay.mockClear();
  held.isOn = false;
  held.delayMs = 0;
});
afterAll(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** The day's own requests to the route, as the events' and the day's are told apart. */
const dayRequests = () => fetchDay.mock.calls.filter(([path]) => String(path).endsWith("/api/day"));

describe("a written day this device has seen", () => {
  it("opens whole, every stop from the first frame, with nothing asked of the route", async () => {
    markSeen(KEY);
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);

    // Every stop from the first frame, none let in a beat at a time.
    expect(screen.getByRole("list", { name: "The day" }).children).toHaveLength(
      KANAZAWA.itinerary.stops.length,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "A calm Saturday in Kanazawa",
    );
    const chart = screen.getByRole("group", { name: /The day's energy/ });
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    expect(dayRequests()).toHaveLength(0);
  });

  it("plays from its empty frame for a visitor who has not, and is seen once it has ended", async () => {
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);

    // Not yet seen as it starts: a visitor who leaves now has it played again next time.
    expect(isSeen(KEY)).toBe(false);
    await vi.waitFor(() => expect(dayRequests()).toHaveLength(1), DAY_TIMEOUT);
    const chart = await screen.findByRole("group", { name: /The day's energy/ }, DAY_TIMEOUT);
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    // Seen once its stream has ended, which a start's day closes after its last place check,
    // a moment after its last row is written.
    await vi.waitFor(() => expect(isSeen(KEY)).toBe(true), DAY_TIMEOUT);
  });

  it("stays whole when another tab clears the storage it was seen by", async () => {
    markSeen(KEY);
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);
    const chart = screen.getByRole("group", { name: /The day's energy/ });
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);

    act(() => {
      localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });

    // Decided as the page first ran: nothing is asked of the route, the day stands.
    expect(dayRequests()).toHaveLength(0);
    expect(screen.getByRole("list", { name: "The day" }).children).toHaveLength(
      KANAZAWA.itinerary.stops.length,
    );
  });

  it("plays again where its build wrote it anew", async () => {
    markSeen(seenKeyOf("kanazawa", "0000000000000000"));
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);
    await vi.waitFor(() => expect(dayRequests()).toHaveLength(1), DAY_TIMEOUT);
  });
});

describe("a written day seen here that the page did not give", () => {
  it("is asked of the route by the version seen, and lands whole as it comes whole", async () => {
    markSeen(KEY);
    // The page gives no day whole: the route has it, and plays it whole at once.
    render(<Day first={KANAZAWA_START_REQUEST} isAddressed />);

    await vi.waitFor(() => expect(dayRequests()).toHaveLength(1), DAY_TIMEOUT);
    const [, init] = dayRequests()[0]!;
    expect(new Headers(init.headers).get(SEEN_DAY_HEADER)).toBe(KEY);
    // Asked of the page each time: the list the day lands in may be drawn anew once it comes.
    await vi.waitFor(
      () =>
        expect(screen.getByRole("list", { name: "The day" }).children).toHaveLength(
          KANAZAWA.itinerary.stops.length,
        ),
      DAY_TIMEOUT,
    );
    const chart = screen.getByRole("group", { name: /The day's energy/ });
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
  });

  it("says it is written once it lands whole, when its wait was said before the route answered", async () => {
    markSeen(KEY);
    // Long enough a wait for the page to say the day is being written.
    held.delayMs = WAIT_SAID_MS;
    render(<Day first={KANAZAWA_START_REQUEST} isAddressed />);

    expect(await screen.findByText("Writing the day", undefined, DAY_TIMEOUT)).toHaveAttribute(
      "role",
      "status",
    );
    const chart = await screen.findByRole("group", { name: /The day's energy/ }, DAY_TIMEOUT);
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    // Drawn anew, whole, the day says it is written, once.
    await vi.waitFor(
      () => expect(screen.getAllByText(THE_DAY_IS_WRITTEN)).toHaveLength(1),
      DAY_TIMEOUT,
    );
  });

  it("says nothing of it once it lands whole, when it came before its wait was said", async () => {
    markSeen(KEY);
    // The route answers at once: no wait is said before the day comes whole.
    render(<Day first={KANAZAWA_START_REQUEST} isAddressed />);

    const chart = await screen.findByRole("group", { name: /The day's energy/ }, DAY_TIMEOUT);
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    // Past the time the status drawn with the day stands empty before it could say so.
    await new Promise((resolve) => setTimeout(resolve, STATUS_STANDS_MS * 2));
    expect(screen.queryByText("Writing the day")).toBeNull();
    expect(screen.queryByText(THE_DAY_IS_WRITTEN)).toBeNull();
  });

  it("is seen once played to its end, by the version its answer said", async () => {
    render(<Day first={KANAZAWA_START_REQUEST} isAddressed />);

    const chart = await screen.findByRole("group", { name: /The day's energy/ }, DAY_TIMEOUT);
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    // Seen once its stream has ended, after its last place check.
    await vi.waitFor(() => expect(isSeen(KEY)).toBe(true), DAY_TIMEOUT);
    expect(seenKeyAt("kanazawa")).toBe(KEY);
  });
});

/** Every status region's words on the page, as a screen reader would hear them next. */
const statusWords = () => screen.queryAllByRole("status").map((status) => status.textContent ?? "");

describe("a written day's play, shown whole on a press", () => {
  it("offers the whole day while it plays, and lands it whole, seen from then on, the city word holding the focus", async () => {
    held.isOn = true;
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);

    const press = await screen.findByRole("button", { name: SHOW_WHOLE_DAY }, DAY_TIMEOUT);
    // Still playing: not every stop is in, and nothing has marked the day seen.
    expect(isSeen(KEY)).toBe(false);
    expect(screen.getByRole("group", { name: /The day's energy/ })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await userEvent.click(press);

    // Whole at once, as a device that has seen it draws it, and seen from now on.
    expect(screen.getByRole("list", { name: "The day" }).children).toHaveLength(
      KANAZAWA.itinerary.stops.length,
    );
    expect(isSeen(KEY)).toBe(true);
    expect(screen.queryByRole("button", { name: SHOW_WHOLE_DAY })).toBeNull();
    // The press went with the play: the focus is on the city word, never on the page.
    expect(screen.getByRole("heading", { level: 1 })).toContainElement(
      document.activeElement as HTMLElement,
    );
    expect(document.activeElement).toHaveAccessibleName("Kanazawa");
    const chart = screen.getByRole("group", { name: /The day's energy/ });
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    // Nothing says the day is still being written, or that it ended without itself.
    for (const words of statusWords()) expect(words).toBe("");
    // Nothing more is asked of the route for it.
    expect(dayRequests()).toHaveLength(1);
  });

  it("offers nothing on a day this device has seen", async () => {
    markSeen(KEY);
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);

    const chart = screen.getByRole("group", { name: /The day's energy/ });
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    expect(screen.queryByRole("button", { name: SHOW_WHOLE_DAY })).toBeNull();
  });

  it("offers nothing once its play has ended", async () => {
    render(<Day first={KANAZAWA_START_REQUEST} written={WRITTEN} isAddressed />);

    const chart = await screen.findByRole("group", { name: /The day's energy/ }, DAY_TIMEOUT);
    await vi.waitFor(() => expect(chart).toHaveAttribute("aria-busy", "false"), DAY_TIMEOUT);
    await screen.findByText(/^Home by/, undefined, DAY_TIMEOUT);
    expect(screen.queryByRole("button", { name: SHOW_WHOLE_DAY })).toBeNull();
  });

  it("offers nothing on a written day the page did not give, which a press could not land whole", async () => {
    held.isOn = true;
    render(<Day first={KANAZAWA_START_REQUEST} isAddressed />);

    await screen.findByText(/^Writing the day · /, undefined, DAY_TIMEOUT);
    expect(screen.queryByRole("button", { name: SHOW_WHOLE_DAY })).toBeNull();
  });
});
