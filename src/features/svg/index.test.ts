import { expect, test } from "bun:test";
import Svg, { schema } from "@/features/svg";

const validSvg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36">' +
  '<path d="M0 0"/></svg>';

test("Svg.parse rejects unknown attributes", () => {
  expect(() =>
    Svg.parse(validSvg.replace("<svg ", '<svg extra="1" '))
  ).toThrow();
  expect(() =>
    Svg.parse(validSvg.replace("<path ", '<path extra="1" '))
  ).toThrow();
});

test("Svg.parse rejects unknown elements", () => {
  expect(() =>
    Svg.parse(validSvg.replace("</svg>", "<circle/></svg>"))
  ).toThrow();
});

test("Svg.parse rejects malformed numeric attributes", () => {
  for (const value of [
    "",
    "12px",
    "+12",
    "1e2",
    "1.",
    "--1",
    "9".repeat(400),
  ]) {
    expect(() =>
      Svg.parse(validSvg.replace('width="36"', `width="${value}"`))
    ).toThrow();
  }
});

test("numeric schema accepts valid values and rejects invalid types", () => {
  expect(schema.attributes.width.safeParse(36).success).toBe(true);
  expect(schema.attributes.width.safeParse("36").success).toBe(true);
  expect(schema.attributes.width.safeParse(".5").success).toBe(true);
  expect(schema.attributes.x.safeParse("-1.5").success).toBe(true);

  for (const value of [null, [], "", "12px", -1]) {
    expect(schema.attributes.width.safeParse(value).success).toBe(false);
  }
});

test("Svg.parse applies transform before schema validation", () => {
  const result = Svg.parse(validSvg, (content) => {
    const svg = content.svg as { "@": Record<string, unknown> };

    delete svg["@"].width;
    delete svg["@"].height;
    svg["@"].viewBox = "0 0 72 72";
  });

  const rootAttributes = result.svg["@"];

  expect("viewBox" in rootAttributes ? rootAttributes.viewBox : undefined).toBe(
    "0 0 72 72"
  );
  expect(() =>
    Svg.parse(validSvg, (content) => {
      delete content.svg;
    })
  ).toThrow();
});
