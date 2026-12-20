import assert from "node:assert";
import { type RankType } from "@/features/rank";
import { constants as suitConstants } from "@/features/suit";
import { constants as svgConstants, type UseAttributes } from "@/features/svg";
import { getAsset } from "@/utils/file";
import loadAsset from "@/features/resources/utils/loadAsset";

import { CourtIDs, CourtRanks } from "@/features/court/data/constants";
import schema, {
  type CourtSymbol,
  type CourtUse,
} from "@/features/court/schema";
import setCourtColor from "@/features/court/utils/setCourtColor";
import getCourtSuits from "@/features/court/utils/getCourtSuits";
import { type CourtRank, type CourtCard } from "@/features/court/types";

export type CourtsRegistry = Map<CourtCard, Court>;
export type CourtUseOptions = Required<
  Pick<
    UseAttributes,
    typeof svgConstants.AttributeNames.X | typeof svgConstants.AttributeNames.Y
  >
>;

class Court {
  private static registryMap: CourtsRegistry | null = null;
  private readonly type: CourtCard;
  private cachedSymbol: CourtSymbol | null = null;

  static get registry(): CourtsRegistry {
    if (this.registryMap) {
      return this.registryMap;
    }

    const registry = new Map<CourtCard, Court>();

    Object.values(suitConstants.SuitTypes).forEach((suit) => {
      CourtRanks.forEach((rank) => {
        const court = `${suit}_${rank}` as const;

        registry.set(court, new Court(court));
      });
    });

    this.registryMap = registry;

    return registry;
  }

  static use(type: CourtCard, options: CourtUseOptions): CourtUse {
    return {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.XLINK_HREF]: `#${CourtIDs[type]}`,
        ...options,
      },
    };
  }

  static isCourtRank(type: RankType): type is CourtRank {
    return CourtRanks.some((rank) => rank === type);
  }

  constructor(type: CourtCard) {
    this.type = type;
  }

  async prepare(): Promise<void> {
    assert(!this.cachedSymbol, "Should only be prepared once");

    const file = getAsset({ type: "court", court: this.type });
    const resource = await loadAsset(file, schema.svg, setCourtColor);
    const resourceContent = resource[svgConstants.ElementNames.SVG];
    const {
      [svgConstants.AttributeNames.XMLNS]: _drop,
      ...resourceAttributes
    } = resourceContent[svgConstants.attributesGroupName];

    this.cachedSymbol = {
      [svgConstants.attributesGroupName]: {
        [svgConstants.AttributeNames.ID]: CourtIDs[this.type],
        ...resourceAttributes,
      },
      [svgConstants.ElementNames.PATH]:
        resourceContent[svgConstants.ElementNames.PATH],
      [svgConstants.ElementNames.USE]: getCourtSuits(this.type),
    };
  }

  get symbol(): CourtSymbol {
    assert(this.cachedSymbol, "Must be prepared before use");

    return this.cachedSymbol;
  }
}

export * as constants from "@/features/court/data/constants";
export * from "@/features/court/types";
export { default as schema, type CourtSymbol } from "@/features/court/schema";

export default Court;
