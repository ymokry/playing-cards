import { beforeAll, describe, expect, test } from "bun:test";
import SVG from "@/features/svg";
import Resources from "@/features/resources";
import Card from "@/features/card";
import { constants as suitConstants } from "@/features/suit";
import { constants as rankConstants } from "@/features/rank";

beforeAll(async () => {
  await Resources.load();
});

describe("Card.get", () => {
  test("generates valid SVG for all suits and ranks", () => {
    for (const suit of Object.values(suitConstants.SuitTypes)) {
      for (const rank of Object.values(rankConstants.RanksTypes)) {
        const card = Card.get({ type: "playing", suit, rank });

        expect(card.startsWith("<svg")).toBe(true);
        expect(() => SVG.parse(card)).not.toThrow();
      }
    }
  });

  test("generates valid SVG for the back and cut cards", () => {
    for (const type of ["back", "cut"] as const) {
      const card = Card.get({ type });

      expect(card.startsWith("<svg")).toBe(true);
      expect(() => SVG.parse(card)).not.toThrow();
    }
  });
});
