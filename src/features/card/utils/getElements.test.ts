import { expect, test } from "bun:test";
import getElements from "@/features/card/utils/getElements";
import { constants as suitConstants } from "@/features/suit";
import { constants as rankConstants } from "@/features/rank";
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
