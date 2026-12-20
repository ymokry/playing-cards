import { expect, test } from "bun:test";
import Court from "@/features/court";
import Pattern, { constants as patternConstants } from "@/features/pattern";
import Rank, { constants as rankConstants } from "@/features/rank";
import Rect, { constants as rectConstants } from "@/features/rect";
import Resources from "@/features/resources";
import Suit, { constants as suitConstants } from "@/features/suit";

test("Resources.load returns one shared promise", async () => {
  const first = Resources.load();
  const second = Resources.load();

  expect(second).toBe(first);
  await first;
  expect(Resources.getRect(rectConstants.RectTypes.OUTER)).toBeDefined();
});

test("Resources returns cached derived resources", async () => {
  await Resources.load();

  const suit = suitConstants.SuitTypes.SPADES;
  const rank = rankConstants.RanksTypes.ACE;
  const pattern = patternConstants.PatternTypes.BACK;
  const rect = rectConstants.RectTypes.OUTER;

  expect(Resources.getSuit(suit)).toBe(Resources.getSuit(suit));
  expect(Resources.getRank(rank)).toBe(Resources.getRank(rank));
  expect(Resources.getCourt("S_K")).toBe(Resources.getCourt("S_K"));
  expect(Resources.getPattern(pattern)).toBe(Resources.getPattern(pattern));
  expect(Resources.getRect(rect)).toBe(Resources.getRect(rect));
});

test("Resource registries return one map", () => {
  expect(Suit.registry).toBe(Suit.registry);
  expect(Rank.registry).toBe(Rank.registry);
  expect(Court.registry).toBe(Court.registry);
  expect(Pattern.registry).toBe(Pattern.registry);
  expect(Rect.registry).toBe(Rect.registry);
});
