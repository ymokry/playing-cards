import { z } from "zod";
import { schema, constants, type UseAttributes } from "@/features/svg";

const pathAttributesSchema =
  schema.elements[constants.ElementNames.PATH].attributes;

const rankPathAttributesSchema = pathAttributesSchema
  .pick({
    [constants.AttributeNames.D]: true,
    [constants.AttributeNames.STROKE_LINECAP]: true,
    [constants.AttributeNames.STROKE_WIDTH]: true,
  })
  .required();

const rankSvgSchema = z.strictObject({
  [constants.ElementNames.SVG]: z.strictObject({
    [constants.attributesGroupName]: schema.elements[
      constants.ElementNames.SVG
    ].attributes
      .pick({
        [constants.AttributeNames.XMLNS]: true,
        [constants.AttributeNames.FILL]: true,
        [constants.AttributeNames.VIEW_BOX]: true,
      })
      .required(),
    [constants.ElementNames.PATH]: z.strictObject({
      [constants.attributesGroupName]: rankPathAttributesSchema,
    }),
  }),
});
export type RankSVG = z.infer<typeof rankSvgSchema>;

type SymbolAttributes = z.infer<typeof schema.elements.symbol.attributes>;
type PathAttributes = z.infer<typeof schema.elements.path.attributes>;

export type RankSymbol = {
  [constants.attributesGroupName]: Required<
    Pick<
      SymbolAttributes,
      | typeof constants.AttributeNames.ID
      | typeof constants.AttributeNames.VIEW_BOX
      | typeof constants.AttributeNames.FILL
      | typeof constants.AttributeNames.PRESERVE_ASPECT_RATIO
    >
  >;
  [constants.ElementNames.PATH]: {
    [constants.attributesGroupName]: Required<
      Pick<
        PathAttributes,
        | typeof constants.AttributeNames.D
        | typeof constants.AttributeNames.STROKE_LINECAP
        | typeof constants.AttributeNames.STROKE_WIDTH
      >
    >;
  };
};

export type RankUse = {
  [constants.attributesGroupName]: Required<
    Pick<
      UseAttributes,
      | typeof constants.AttributeNames.XLINK_HREF
      | typeof constants.AttributeNames.WIDTH
      | typeof constants.AttributeNames.HEIGHT
      | typeof constants.AttributeNames.X
      | typeof constants.AttributeNames.Y
      | typeof constants.AttributeNames.STROKE
    >
  >;
};

export default { svg: rankSvgSchema };
