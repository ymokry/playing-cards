import { expect, test } from "bun:test";
import Svg from "@/features/svg";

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
