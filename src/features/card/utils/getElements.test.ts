import { expect, test } from "bun:test";
import getElements from "@/features/card/utils/getElements";
import { constants as suitConstants } from "@/features/suit";
import { constants as rankConstants } from "@/features/rank";
import { constants as resourceConstants } from "@/features/resources";
import { type LayoutElement } from "@/features/card/layout";

test("getElements rejects an unknown element type", () => {
  const elements = [{ type: "unknown" }] as unknown as LayoutElement[];

  expect(() =>
    getElements(elements, {
      suit: suitConstants.SuitTypes.SPADES,
      rank: rankConstants.RanksTypes.TWO,
    })
  ).toThrow("Unknown element type");
});

test("getElements rejects a court element with a non-court rank", () => {
  const elements = [
    { type: resourceConstants.ResourceTypes.COURT, x: 0, y: 0 },
  ];

  expect(() =>
    getElements(elements, {
      suit: suitConstants.SuitTypes.SPADES,
      rank: rankConstants.RanksTypes.TWO,
    })
  ).toThrow("Invalid court rank");
});
