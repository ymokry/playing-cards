import assert from "node:assert";
import { Palette } from "@/data/constants";
import { constants as svgConstants, type RectAttributes } from "@/features/svg";
import { getAsset } from "@/utils/file";
import loadAsset from "@/features/resources/utils/loadAsset";

import { PatternIDs, PatternTypes } from "@/features/pattern/data/constants";
import schema, {
  type PatternDef,
  type PatternRect,
} from "@/features/pattern/schema";
import { type PatternType } from "@/features/pattern/types";

export type PatternRegistry = Map<PatternType, Pattern>;
export type PatternRectOptions = Required<
  Pick<
    RectAttributes,
    | typeof svgConstants.AttributeNames.WIDTH
    | typeof svgConstants.AttributeNames.HEIGHT
    | typeof svgConstants.AttributeNames.X
    | typeof svgConstants.AttributeNames.Y
  >
> & { radius?: number };

class Pattern {
  private static registryMap: PatternRegistry | null = null;
  private readonly type: PatternType;
  private cachedPattern: PatternDef | null = null;

  static get registry(): PatternRegistry {
    if (this.registryMap) {
      return this.registryMap;
    }

    const registry = new Map<PatternType, Pattern>();

    Object.values(PatternTypes).forEach((pattern) => {
      registry.set(pattern, new Pattern(pattern));
    });

    this.registryMap = registry;

    return registry;
  }

  static use(
    type: PatternType,
    { radius, ...attributes }: PatternRectOptions
  ): PatternRect {
    return {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.FILL]: `url(#${PatternIDs[type]})`,
        ...attributes,
        ...(radius !== undefined && {
          [svgConstants.AttributeNames.RX]: radius,
          [svgConstants.AttributeNames.RY]: radius,
        }),
      },
    };
  }

  constructor(type: PatternType) {
    this.type = type;
  }

  async prepare(): Promise<void> {
    assert(!this.cachedPattern, "Should only be prepared once");

    const file = getAsset({ type: "pattern", pattern: this.type });
    const resource = await loadAsset(file, schema.svg);
    const resourceContent = resource[svgConstants.ElementNames.SVG];
    const resourceAttributes =
      resourceContent[svgConstants.attributesGroupName];
    const resourcePathAttributes =
      resourceContent[svgConstants.ElementNames.PATH][
        svgConstants.attributesGroupName
      ];

    this.cachedPattern = {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.ID]: PatternIDs[this.type],
        [svgConstants.AttributeNames.WIDTH]:
          resourceAttributes[svgConstants.AttributeNames.WIDTH],
        [svgConstants.AttributeNames.HEIGHT]:
          resourceAttributes[svgConstants.AttributeNames.HEIGHT],
        [svgConstants.AttributeNames.PATTERN_UNITS]:
          svgConstants.PatternUnits.USER_SPACE,
      },
      [svgConstants.ElementNames.PATH]: {
        [svgConstants.attributesGroupName]: {
          [svgConstants.AttributeNames.D]:
            resourcePathAttributes[svgConstants.AttributeNames.D],
          [svgConstants.AttributeNames.FILL]: Palette.RED,
          ...(resourcePathAttributes[svgConstants.AttributeNames.FILL_RULE] && {
            [svgConstants.AttributeNames.FILL_RULE]:
              resourcePathAttributes[svgConstants.AttributeNames.FILL_RULE],
          }),
        },
      },
    };
  }

  get pattern(): PatternDef {
    assert(this.cachedPattern, "Must be prepared before use");

    return this.cachedPattern;
  }
}

export * as constants from "@/features/pattern/data/constants";
export * from "@/features/pattern/types";
export { default as schema, type PatternDef } from "@/features/pattern/schema";

export default Pattern;
