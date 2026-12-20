import { expect, test } from "bun:test";
import Svg from "@/features/svg";
import removeDefaultRankStroke from "./removeDefaultRankStroke";

test("removeDefaultRankStroke removes only the stroke attribute", () => {
  const input =
    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36">' +
    '<path stroke="currentColor" stroke-width="4" d="M0 0"/></svg>';
  const output = Svg.stringify(removeDefaultRankStroke(input));

  expect(output).not.toContain("stroke=");
  expect(output).toContain('stroke-width="4"');
  expect(output).toContain('d="M0 0"');
});
