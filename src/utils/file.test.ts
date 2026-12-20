import { expect, test } from "bun:test";
import { saveCard } from "@/utils/file";

test("saveCard rejects a path traversal name", () => {
  expect(() => saveCard("../escape", "<svg/>")).toThrow("Invalid card name");
});
