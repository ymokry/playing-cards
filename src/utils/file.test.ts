import { expect, test } from "bun:test";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import paths from "@/data/paths";
import { getAsset, saveCard } from "@/utils/file";

test("saveCard rejects invalid card names", async () => {
  const invalidNames = ["../escape", "", "a/b", "a b", "a.svg", "a\\b"];

  await Promise.all(
    invalidNames.map(async (name) => {
      await expect(saveCard(name, "<svg/>")).rejects.toThrow(
        "Invalid card name"
      );
    })
  );
});

test("getAsset rejects an unknown asset type", () => {
  expect(() =>
    getAsset({ type: "unknown" } as unknown as Parameters<typeof getAsset>[0])
  ).toThrow("Unknown asset type");
});

test("saveCard writes a valid card file", async () => {
  const targetPath = path.resolve(paths.dist, "test-card.svg");

  await mkdir(paths.dist, { recursive: true });

  try {
    const bytes = await saveCard("test-card", "<svg/>");

    expect(bytes).toBeGreaterThan(0);
    expect(await Bun.file(targetPath).text()).toBe("<svg/>");
  } finally {
    await rm(targetPath, { force: true });
  }
});
