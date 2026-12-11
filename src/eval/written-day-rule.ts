import { wrapLanguageModel, type LanguageModelMiddleware } from "ai";
import type { StreamingModel } from "@/lib/live/streamed-call";
import { withRuleAfterInstructions } from "./shadow-experiment";

/**
 * A rule a day round says to the day's own call alone, after the day's instructions
 * (`EVAL_DAY_RULE`), for a round that writes days the site keeps (`docs/decisions.md`, "The
 * public site offers only days the product wrote"). A written day is shown on later dates of its
 * weekday than the one it was written for, which its words cannot know, so it is written under
 * the visitor's prompt and this one rule. The route and the live prompt never send it: a
 * visitor's day is read on its own date.
 */

export const DAY_RULES = ["undated", "christmas", "christmas-closures"] as const;
export type DayRule = (typeof DAY_RULES)[number];

/**
 * Words that stay true on every date a written day is shown: no month or season, and no clock
 * time for the sun, which the page draws for each date itself. The light is still said, as what
 * it does at the place and the hour.
 */
export const UNDATED_RULE = `This day is kept and shown again on the same weekday for weeks after its date, and the page draws each date's sunrise, sunset and dark itself. So that every line stays true on each of those dates:
1. Never name the month or the season, or anything only one time of year has.
2. Never give a clock time for sunrise, sunset or dark, nor say when the light goes.
Say what the light does at the place and the hour instead, as the voice asks.`;

/**
 * Words for a city's Christmas season (`docs/decisions.md`, "A city's written day has a Christmas
 * season"): the day may be one of the holidays, but it is shown on every date of its weekday from
 * 19 December to 6 January, Christmas Day, Boxing Day and New Year's Day among them for some
 * weekdays, so no line names one date and no stop needs a place that closes on a holiday. The sun
 * is still the page's to draw.
 */
export const CHRISTMAS_RULE = `This day is kept and shown again on the same weekday each week from 19 December to 6 January, and the page draws each date's sunrise, sunset and dark itself. It is a day of the Christmas holidays, and every line and every stop must stay true on each of those dates, Christmas Day, 26 December and New Year's Day among them:
1. The day may be of the holidays: the city's lights and decorations, a winter walk, the food and drink the city keeps for this time of year. Name no single date, and never say it is Christmas Eve, Christmas Day or New Year's Eve.
2. Choose places that open on public holidays as on any day: parks, streets, squares, viewpoints, churches, landmarks open every day, and cafés, bars and restaurants that stay open through the holidays. Never send a visitor to a shop, a museum or a place that closes on holidays.
3. Name no market, show or event unless it runs on every one of those dates; when you are not sure, leave it out and say what the street itself offers.
4. Never give a clock time for sunrise, sunset or dark, nor say when the light goes.
Say what the light does at the place and the hour instead, as the voice asks.`;

/**
 * The Christmas rule with the holidays' closures named, for a city whose day under the plain rule
 * still sent a visitor to a market, a monument or a museum on a date it is shut: the model knows
 * those dates when they are named, and not when they are only implied.
 */
export const CHRISTMAS_CLOSURES_RULE = `${CHRISTMAS_RULE}
On 25 and 26 December and from 1 to 3 January, take as shut: markets of every kind, covered markets and food halls among them, and the streets of stalls around them; museums and galleries; state monuments, fortresses and archaeological sites; shops and shopping streets. Plan the day so each stop and each alternative still works on those dates, and say nothing that is only true on other dates, such as a market's stalls closing or every stall being open.`;

const RULES: Readonly<Record<DayRule, string>> = {
  undated: UNDATED_RULE,
  christmas: CHRISTMAS_RULE,
  "christmas-closures": CHRISTMAS_CLOSURES_RULE,
};

/** How a round says what it changed on the day's call, or null for a day as production sends it. */
export function dayRuleLabel(rule: DayRule | null): string | null {
  return rule === null ? null : `the ${rule} rule after the day's instructions`;
}

/** Adds the rule to the day's first system message, leaving everything else as sent. */
function dayRuleMiddleware(rule: DayRule): LanguageModelMiddleware {
  return {
    transformParams: async ({ params }) => ({
      ...params,
      prompt: withRuleAfterInstructions(params.prompt, RULES[rule]),
    }),
  };
}

/** The day's model for a round: as given, or wrapped to say the round's rule. */
export function dayModelFor(model: StreamingModel, rule: DayRule | null): StreamingModel {
  if (rule === null) return model;
  return wrapLanguageModel({ model, middleware: dayRuleMiddleware(rule) });
}
