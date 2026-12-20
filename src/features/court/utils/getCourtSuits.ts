import assert from "node:assert";
import Suit, {
  constants as suitConstants,
  type SuitType,
} from "@/features/suit";
import { type UseContent } from "@/features/svg";
import { courtLayouts } from "@/features/court/data/layouts";

import { type CourtCard } from "@/features/court/types";

const getCourtSuit = (type: CourtCard): SuitType => {
  const [suit] = type.split("_");
  const validSuit = Object.values(suitConstants.SuitTypes).find(
    (value) => value === suit
  );

  assert(validSuit, `Invalid suit in court card: ${type}`);

  return validSuit;
};

const getCourtSuits = (courtCard: CourtCard): UseContent[] => {
  const suit = getCourtSuit(courtCard);

  return courtLayouts[courtCard].map((options) => Suit.use(suit, options));
};

export default getCourtSuits;
