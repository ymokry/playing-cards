import { expect, test } from "bun:test";
import Svg from "@/features/svg";
import setCourtColor from "./setCourtColor";

test("setCourtColor changes attribute values only", () => {
  const input =
    '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36">' +
    '<path stroke="currentColor" fill="currentColor" d="M0 0 currentColor"/></svg>';
  const output = Svg.stringify(setCourtColor(input));

  expect(output).toContain('stroke="#151515"');
  expect(output).toContain('fill="#151515"');
  expect(output).toContain('d="M0 0 currentColor"');
});
