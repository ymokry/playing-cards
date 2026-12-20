import assert from "node:assert";
import { Palette, type Color } from "@/data/constants";
import { constants as svgConstants, type UseAttributes } from "@/features/svg";
import { getAsset } from "@/utils/file";
import loadAsset from "@/features/resources/utils/loadAsset";

import { SuitIDs, SuitTypes } from "@/features/suit/data/constants";
import schema, { type SuitSymbol, type SuitUse } from "@/features/suit/schema";
import { type SuitType } from "@/features/suit/types";

export type SuitsRegistry = Map<SuitType, Suit>;
export type SuitUseOptions = Required<
  Pick<
    UseAttributes,
    typeof svgConstants.AttributeNames.X | typeof svgConstants.AttributeNames.Y
  >
> &
  Pick<UseAttributes, typeof svgConstants.AttributeNames.TRANSFORM> & {
    size: number;
  };

class Suit {
  private static registryMap: SuitsRegistry | null = null;
  private readonly type: SuitType;
  private cachedSymbol: SuitSymbol | null = null;

  static get registry(): SuitsRegistry {
    if (this.registryMap) {
      return this.registryMap;
    }

    const registry = new Map<SuitType, Suit>();

    Object.values(SuitTypes).forEach((suit) => {
      registry.set(suit, new Suit(suit));
    });

    this.registryMap = registry;

    return registry;
  }

  static use(type: SuitType, { size, ...attributes }: SuitUseOptions): SuitUse {
    return {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.XLINK_HREF]: `#${SuitIDs[type]}`,
        [svgConstants.AttributeNames.WIDTH]: size,
        [svgConstants.AttributeNames.HEIGHT]: size,
        ...attributes,
      },
    };
  }

  static getColorBySuit(type: SuitType): Color {
    const redSuit: Readonly<SuitType[]> = [
      SuitTypes.DIAMONDS,
      SuitTypes.HEARTS,
    ];

    return redSuit.includes(type) ? Palette.RED : Palette.BLACK;
  }

  constructor(type: SuitType) {
    this.type = type;
  }

  async prepare(): Promise<void> {
    assert(!this.cachedSymbol, "Should only be prepared once");

    const file = getAsset({ type: "suit", suit: this.type });
    const resource = await loadAsset(file, schema.svg);
    const resourceContent = resource[svgConstants.ElementNames.SVG];
    const resourceAttributes =
      resourceContent[svgConstants.attributesGroupName];
    const resourcePathAttributes =
      resourceContent[svgConstants.ElementNames.PATH][
        svgConstants.attributesGroupName
      ];

    this.cachedSymbol = {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.ID]: SuitIDs[this.type],
        [svgConstants.AttributeNames.VIEW_BOX]:
          resourceAttributes[svgConstants.AttributeNames.VIEW_BOX],
      },
      [svgConstants.ElementNames.PATH]: {
        [svgConstants.attributesGroupName]: {
          [svgConstants.AttributeNames.FILL]: Suit.getColorBySuit(this.type),
          [svgConstants.AttributeNames.D]:
            resourcePathAttributes[svgConstants.AttributeNames.D],
        },
      },
    };
  }

  get symbol(): SuitSymbol {
    assert(this.cachedSymbol, "Must be prepared before use");

    return this.cachedSymbol;
  }
}

export * as constants from "@/features/suit/data/constants";
export * from "@/features/suit/types";
export { default as schema, type SuitSymbol } from "@/features/suit/schema";

export default Suit;
