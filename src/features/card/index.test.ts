import { beforeAll, describe, expect, test } from "bun:test";
import SVG, {
  type RectWithIDContent,
  type SVGContent,
  type SymbolContent,
  type UseContent,
} from "@/features/svg";
import Resources from "@/features/resources";
import Card from "@/features/card";
import Court, { constants as courtConstants } from "@/features/court";
import { constants as suitConstants } from "@/features/suit";
import { constants as rankConstants } from "@/features/rank";

const toArray = <Type>(value: Type | Type[] | undefined): Type[] => {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

const getUses = (svg: SVGContent): UseContent[] => {
  const uses = toArray(svg.use);

  for (const group of toArray(svg.g)) {
    uses.push(...toArray(group.use));
  }

  return uses;
};

const getSymbols = (svg: SVGContent): SymbolContent[] =>
  toArray(svg.defs?.symbol);

const getRects = (svg: SVGContent): RectWithIDContent[] =>
  toArray(svg.defs?.rect);

const getRootViewBox = (svg: SVGContent): string => {
  const attributes = svg["@"];

  if (!("viewBox" in attributes)) {
    throw new Error("Expected a root viewBox");
  }

  return attributes.viewBox;
};

const getSymbolViewBox = (symbol: SymbolContent): string => {
  const attributes = symbol["@"];

  if (!("viewBox" in attributes)) {
    throw new Error("Expected a symbol viewBox");
  }

  return attributes.viewBox;
};

const getSymbolDimensions = (
  symbol: SymbolContent
): { width: number; height: number } => {
  const attributes = symbol["@"];

  if (!("width" in attributes)) {
    throw new Error("Expected symbol width and height");
  }

  return { width: attributes.width, height: attributes.height };
};

beforeAll(async () => {
  await Resources.load();
});

describe("Card.get", () => {
  test("generates expected geometry, fills, and symbols for all playing cards", () => {
    let count = 0;

    for (const suit of Object.values(suitConstants.SuitTypes)) {
      for (const rank of Object.values(rankConstants.RanksTypes)) {
        count += 1;

        const svg = SVG.parse(Card.get({ type: "playing", suit, rank })).svg;
        const color =
          suit === suitConstants.SuitTypes.HEARTS ||
          suit === suitConstants.SuitTypes.DIAMONDS
            ? "#AB2A15"
            : "#151515";
        const rankId = rankConstants.RankIDs[rank];
        const suitId = suitConstants.SuitIDs[suit];
        const rootAttributes = svg["@"];

        expect(getRootViewBox(svg)).toBe("0 0 240 336");
        expect(rootAttributes.xmlns).toBe("http://www.w3.org/2000/svg");
        expect(rootAttributes["xmlns:xlink"]).toBe(
          "http://www.w3.org/1999/xlink"
        );

        const symbols = getSymbols(svg);

        if (Court.isCourtRank(rank)) {
          const courtId = courtConstants.CourtIDs[`${suit}_${rank}`];

          expect(symbols.map((symbol) => symbol["@"].id)).toEqual([
            rankId,
            suitId,
            courtId,
          ]);

          const courtSymbol = symbols[2];

          const dimensions = getSymbolDimensions(courtSymbol);

          expect(dimensions.width).toBe(144);
          expect(dimensions.height).toBe(240);
          expect(courtSymbol["@"].fill).toBe("none");

          const courtUses = toArray(courtSymbol.use);

          expect(courtUses.length).toBeGreaterThan(0);

          for (const courtUse of courtUses) {
            expect(courtUse["@"]["xlink:href"]).toBe(`#${suitId}`);
          }
        } else {
          expect(symbols.map((symbol) => symbol["@"].id)).toEqual([
            rankId,
            suitId,
          ]);
        }

        const rankSymbol = symbols[0];

        expect(getSymbolViewBox(rankSymbol)).toBe("0 0 36 36");
        expect(rankSymbol["@"].preserveAspectRatio).toBe("xMinYMid");
        expect(rankSymbol["@"].fill).toBe("none");

        const rankPath = toArray(rankSymbol.path)[0];

        expect(rankPath?.["@"]["stroke-width"]).toBe(4.5);
        expect(rankPath?.["@"]["stroke-linecap"]).toBe("square");
        expect(rankPath?.["@"].d.length).toBeGreaterThan(0);

        const suitSymbol = symbols[1];

        expect(getSymbolViewBox(suitSymbol)).toBe("0 0 16 16");

        const suitPath = toArray(suitSymbol.path)[0];

        expect(suitPath?.["@"].fill).toBe(color);
        expect(suitPath?.["@"].d.length).toBeGreaterThan(0);

        const rects = getRects(svg);
        const outerRect = rects.find((rect) => rect["@"].id === "rco");

        expect(outerRect?.["@"].width).toBe(240);
        expect(outerRect?.["@"].height).toBe(336);
        expect(outerRect?.["@"].fill).toBe("#fff");
        expect(outerRect?.["@"].rx).toBe(12);
        expect(outerRect?.["@"].ry).toBe(12);

        const uses = getUses(svg);
        const hrefs = uses.map((use) => use["@"]["xlink:href"]);

        expect(hrefs).toContain("#rco");
        expect(hrefs).toContain("#g");

        const rotatedGroup = uses.find(
          (use) => use["@"].transform === "rotate(180 120 168)"
        );

        expect(rotatedGroup?.["@"]["xlink:href"]).toBe("#g");

        const groups = toArray(svg.g);

        expect(groups).toHaveLength(1);

        const groupUses = toArray(groups[0].use);
        const rankUse = groupUses.find(
          (use) => use["@"]["xlink:href"] === `#${rankId}`
        );

        expect(rankUse?.["@"].stroke).toBe(color);
        expect(rankUse?.["@"].width).toBe(36);
        expect(rankUse?.["@"].height).toBe(36);
        expect(rankUse?.["@"].x).toBe(6);
        expect(rankUse?.["@"].y).toBe(12);

        const signSuitUse = groupUses.find(
          (use) => use["@"]["xlink:href"] === `#${suitId}` && use["@"].x === 12
        );

        expect(signSuitUse?.["@"].y).toBe(52);
        expect(signSuitUse?.["@"].width).toBe(24);
        expect(signSuitUse?.["@"].height).toBe(24);

        if (Court.isCourtRank(rank)) {
          const courtId = courtConstants.CourtIDs[`${suit}_${rank}`];
          const innerRect = rects.find((rect) => rect["@"].id === "rci");
          const innerUse = uses.find(
            (use) => use["@"]["xlink:href"] === "#rci"
          );
          const courtUse = groupUses.find(
            (use) => use["@"]["xlink:href"] === `#${courtId}`
          );

          expect(innerRect?.["@"].width).toBe(144);
          expect(innerRect?.["@"].height).toBe(240);
          expect(innerRect?.["@"].fill).toBe("none");
          expect(innerRect?.["@"].stroke).toBe("#151515");
          expect(innerUse?.["@"].x).toBe(48);
          expect(innerUse?.["@"].y).toBe(48);
          expect(courtUse?.["@"].x).toBe(48);
          expect(courtUse?.["@"].y).toBe(48);
        }

        const definedIds = new Set([
          ...symbols.map((symbol) => symbol["@"].id),
          ...rects.map((rect) => rect["@"].id),
          "g",
        ]);

        for (const href of hrefs) {
          expect(definedIds.has(href.slice(1))).toBe(true);
        }
      }
    }

    expect(count).toBe(52);
  });

  test("generates expected geometry, fills, and symbols for back and cut cards", () => {
    const back = SVG.parse(Card.get({ type: "back" })).svg;

    expect(getRootViewBox(back)).toBe("0 0 240 336");

    const backRect = toArray(back.rect)[0];

    expect(backRect?.["@"].width).toBe(216);
    expect(backRect?.["@"].height).toBe(312);
    expect(backRect?.["@"].x).toBe(12);
    expect(backRect?.["@"].y).toBe(12);
    expect(backRect?.["@"].rx).toBe(12);
    expect(backRect?.["@"].ry).toBe(12);
    expect(backRect?.["@"].fill).toBe("url(#pb)");

    const backUses = getUses(back);

    expect(backUses).toHaveLength(1);
    expect(backUses[0]["@"]["xlink:href"]).toBe("#rco");

    const backRects = getRects(back);

    expect(backRects.map((rect) => rect["@"].id)).toEqual(["rco"]);
    expect(backRects[0]["@"].width).toBe(240);
    expect(backRects[0]["@"].height).toBe(336);
    expect(backRects[0]["@"].fill).toBe("#fff");

    const pattern = toArray(back.defs?.pattern)[0];

    expect(pattern?.["@"].id).toBe("pb");
    expect(pattern?.["@"].width).toBe(24);
    expect(pattern?.["@"].height).toBe(24);
    expect(pattern?.["@"].patternUnits).toBe("userSpaceOnUse");

    const patternPath = toArray(pattern?.path)[0];

    expect(patternPath?.["@"].fill).toBe("#AB2A15");
    expect(patternPath?.["@"].d.length).toBeGreaterThan(0);

    const cut = SVG.parse(Card.get({ type: "cut" })).svg;

    expect(getRootViewBox(cut)).toBe("0 0 240 336");

    const cutUses = getUses(cut);

    expect(cutUses).toHaveLength(1);
    expect(cutUses[0]["@"]["xlink:href"]).toBe("#rcc");

    const cutRects = getRects(cut);

    expect(cutRects.map((rect) => rect["@"].id)).toEqual(["rcc"]);
    expect(cutRects[0]["@"].width).toBe(240);
    expect(cutRects[0]["@"].height).toBe(336);
    expect(cutRects[0]["@"].fill).toBe("#AB2A15");
    expect(cutRects[0]["@"].rx).toBe(12);
    expect(cutRects[0]["@"].ry).toBe(12);
  });

  test("rejects an unknown card type", () => {
    expect(() =>
      Card.get({ type: "unknown" } as unknown as Parameters<typeof Card.get>[0])
    ).toThrow("Unknown card type");
  });
});
