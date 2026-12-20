import { expect, test } from "bun:test";
import Resources from "@/features/resources";
import { constants as rectConstants } from "@/features/rect";

test("Resources.load returns one shared promise", async () => {
  const first = Resources.load();
  const second = Resources.load();

  expect(second).toBe(first);
  await first;
  expect(Resources.getRect(rectConstants.RectTypes.OUTER)).toBeDefined();
});
