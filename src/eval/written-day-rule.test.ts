// @vitest-environment node
import { generateText } from "ai";
import { describe, expect, it } from "vitest";
import { BANNED_PHRASES } from "@/lib/quality/banned-phrases";
import { fakeClaude } from "@/lib/fixtures/live/mock-claude";
import {
  CHRISTMAS_CLOSURES_RULE,
  CHRISTMAS_RULE,
  dayModelFor,
  dayRuleLabel,
  UNDATED_RULE,
  type DayRule,
} from "./written-day-rule";

async function sentWith(rule: DayRule | null) {
  const claude = fakeClaude({ kind: "message", text: "{}", usage: { input: 10, output: 2 } });
  const base = claude.provider("claude-sonnet-5-5");
  const model = dayModelFor(base, rule);
  await generateText({
    model,
    instructions: "Plan the day.",
    prompt: "<request>{}</request>",
    maxRetries: 0,
  });
  return { body: claude.requests[0]!, base, model };
}

describe("a day written for the site to keep", () => {
  it("is sent as production sends it when the round names no rule", async () => {
    const { body, base, model } = await sentWith(null);

    expect(model).toBe(base);
    expect(JSON.stringify(body.system)).not.toContain("kept and shown again");
  });

  it("says the undated rule after the day's own instructions, once, and changes nothing else", async () => {
    const { body } = await sentWith("undated");
    const system = JSON.stringify(body.system);

    expect(system.indexOf("Plan the day.")).toBeLessThan(system.indexOf("kept and shown again"));
    expect(system.split("kept and shown again")).toHaveLength(2);
    expect(JSON.stringify(body.messages)).toContain("<request>{}</request>");
    expect(JSON.stringify(body.messages)).not.toContain("kept and shown again");
  });

  it("asks for no month, no season and no clock time for the sun, and still for the light", () => {
    expect(UNDATED_RULE).toContain("Never name the month or the season");
    expect(UNDATED_RULE).toContain("Never give a clock time for sunrise, sunset or dark");
    expect(UNDATED_RULE).toContain("Say what the light does at the place and the hour");
  });

  it("lets a Christmas season's day be of the holidays, true on every date it is shown on", () => {
    expect(CHRISTMAS_RULE).toContain("from 19 December to 6 January");
    expect(CHRISTMAS_RULE).toContain("Name no single date");
    expect(CHRISTMAS_RULE).toContain("Choose places that open on public holidays");
    expect(CHRISTMAS_RULE).toContain("Name no market, show or event unless it runs on every one");
    expect(CHRISTMAS_RULE).toContain("Never give a clock time for sunrise, sunset or dark");
  });

  it("says the Christmas rule after the day's own instructions, once", async () => {
    const { body } = await sentWith("christmas");
    const system = JSON.stringify(body.system);

    expect(system.indexOf("Plan the day.")).toBeLessThan(
      system.indexOf("19 December to 6 January"),
    );
    expect(system.split("19 December to 6 January")).toHaveLength(2);
  });

  it("names the holidays' closures on top of the Christmas rule, alternatives included", () => {
    expect(CHRISTMAS_CLOSURES_RULE.startsWith(CHRISTMAS_RULE)).toBe(true);
    expect(CHRISTMAS_CLOSURES_RULE).toContain("On 25 and 26 December and from 1 to 3 January");
    expect(CHRISTMAS_CLOSURES_RULE).toContain("covered markets and food halls");
    expect(CHRISTMAS_CLOSURES_RULE).toContain("each stop and each alternative");
  });

  it.each([UNDATED_RULE, CHRISTMAS_RULE, CHRISTMAS_CLOSURES_RULE])(
    "names no phrase the day's banned list holds, so the rule cannot teach one",
    (text) => {
      const rule = text.toLowerCase();
      expect(BANNED_PHRASES.filter((phrase) => rule.includes(phrase.toLowerCase()))).toEqual([]);
    },
  );

  it("names what it changed for the round's report", () => {
    expect(dayRuleLabel(null)).toBeNull();
    expect(dayRuleLabel("undated")).toBe("the undated rule after the day's instructions");
    expect(dayRuleLabel("christmas")).toBe("the christmas rule after the day's instructions");
    expect(dayRuleLabel("christmas-closures")).toBe(
      "the christmas-closures rule after the day's instructions",
    );
  });
});
