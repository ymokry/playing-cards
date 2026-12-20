import { expect, test } from "bun:test";
import { type CourtCard } from "@/features/court/types";
import getCourtSuits from "@/features/court/utils/getCourtSuits";

test("getCourtSuits rejects an invalid suit prefix", () => {
  expect(() => getCourtSuits("X_JACK" as unknown as CourtCard)).toThrow(
    "Invalid suit in court card"
  );
});
