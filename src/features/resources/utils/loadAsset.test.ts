import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import loadAsset from "@/features/resources/utils/loadAsset";
import { schema } from "@/features/svg";

let directory = "";
let missingFile = "";
let malformedFile = "";
let validFile = "";

beforeAll(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "playing-cards-assets-"));
  missingFile = path.join(directory, "missing.svg");
  malformedFile = path.join(directory, "malformed.svg");
  validFile = path.join(directory, "valid.svg");

  await writeFile(
    malformedFile,
    '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36">' +
      '<path d="M0 0" extra="1"/></svg>'
  );
  await writeFile(
    validFile,
    '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36">' +
      '<path d="M0 0"/></svg>'
  );
});

afterAll(async () => {
  await rm(directory, { recursive: true, force: true });
});

test("loadAsset reports a missing asset", async () => {
  await expect(
    loadAsset(Bun.file(missingFile), schema.elements.svg.element)
  ).rejects.toThrow(`Cannot find ${missingFile} asset`);
});

test("loadAsset rejects malformed SVG with schema details", async () => {
  const load = loadAsset(Bun.file(malformedFile), schema.elements.svg.element);

  await expect(load).rejects.toThrow(`Cannot parse ${malformedFile} asset`);
  await expect(load).rejects.toThrow('"code": "unrecognized_keys"');
});

test("loadAsset rejects an asset that does not match its schema", async () => {
  const load = loadAsset(Bun.file(validFile), schema.elements.pattern.element);

  await expect(load).rejects.toThrow(`Cannot parse ${validFile} asset`);
  await expect(load).rejects.toThrow("invalid_union");
});
