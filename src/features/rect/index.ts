import config from "@/data/config";
import { Palette } from "@/data/constants";
import { constants as svgConstants, type UseAttributes } from "@/features/svg";

import { RectIDs, RectTypes } from "@/features/rect/data/constants";
import { type RectUse, type RectDef } from "@/features/rect/schema";
import { type RectType } from "@/features/rect/types";

export type RectsRegistry = Map<RectType, Rect>;
export type RectUseOptions = Pick<
  UseAttributes,
  typeof svgConstants.AttributeNames.X | typeof svgConstants.AttributeNames.Y
>;

class Rect {
  private static registryMap: RectsRegistry | null = null;
  private readonly cachedRect: RectDef;

  static get registry(): RectsRegistry {
    if (this.registryMap) {
      return this.registryMap;
    }

    const registry = new Map<RectType, Rect>();

    Object.values(RectTypes).forEach((rect) => {
      registry.set(rect, new Rect(rect));
    });

    this.registryMap = registry;

    return registry;
  }

  static use(type: RectType, attributes: RectUseOptions = {}): RectUse {
    return {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.XLINK_HREF]: `#${RectIDs[type]}`,
        ...attributes,
      },
    };
  }

  constructor(type: RectType) {
    const attributes =
      type === RectTypes.INNER
        ? {
            [svgConstants.AttributeNames.WIDTH]: config.content.WIDTH,
            [svgConstants.AttributeNames.HEIGHT]: config.content.HEIGHT,
            [svgConstants.AttributeNames.STROKE]: Palette.BLACK,
            [svgConstants.AttributeNames.FILL]: Palette.NONE,
          }
        : {
            [svgConstants.AttributeNames.WIDTH]: config.card.WIDTH,
            [svgConstants.AttributeNames.HEIGHT]: config.card.HEIGHT,
            [svgConstants.AttributeNames.RX]: config.card.RADIUS,
            [svgConstants.AttributeNames.RY]: config.card.RADIUS,
            [svgConstants.AttributeNames.FILL]:
              type === RectTypes.OUTER ? Palette.WHITE : Palette.RED,
          };

    this.cachedRect = {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.ID]: RectIDs[type],
        ...attributes,
      },
    };
  }

  get rect(): RectDef {
    return this.cachedRect;
  }
}

export * as constants from "@/features/rect/data/constants";
export * from "@/features/rect/types";
export { default as schema, type RectDef } from "@/features/rect/schema";

export default Rect;
