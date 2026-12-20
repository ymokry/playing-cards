import { expect, test } from "bun:test";
import Pattern, { constants as patternConstants } from "@/features/pattern";
import { constants as svgConstants } from "@/features/svg";

const options = {
  width: 10,
  height: 10,
  x: 0,
  y: 0,
};

test("Pattern.use keeps a zero radius", () => {
  const result = Pattern.use(patternConstants.PatternTypes.BACK, {
    ...options,
    radius: 0,
  });
  const attributes = result[svgConstants.attributesGroupName];

  expect(attributes[svgConstants.AttributeNames.RX]).toBe(0);
  expect(attributes[svgConstants.AttributeNames.RY]).toBe(0);
});

test("Pattern.use omits rx and ry when radius is unset", () => {
  const result = Pattern.use(patternConstants.PatternTypes.BACK, options);
  const attributes = result[svgConstants.attributesGroupName];

  expect(attributes[svgConstants.AttributeNames.RX]).toBeUndefined();
  expect(attributes[svgConstants.AttributeNames.RY]).toBeUndefined();
});
