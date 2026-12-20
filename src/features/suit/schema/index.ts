import { z } from "zod";
import { schema, constants, type UseAttributes } from "@/features/svg";

const pathAttributesSchema =
  schema.elements[constants.ElementNames.PATH].attributes;

const suitPathBaseAttributesSchema = pathAttributesSchema.pick({
  [constants.AttributeNames.D]: true,
});

const suitSvgSchema = z.strictObject({
  [constants.ElementNames.SVG]: z.strictObject({
    [constants.attributesGroupName]: schema.elements[
      constants.ElementNames.SVG
    ].attributes
      .pick({
        [constants.AttributeNames.XMLNS]: true,
        [constants.AttributeNames.VIEW_BOX]: true,
      })
      .required(),
    [constants.ElementNames.PATH]: z.strictObject({
      [constants.attributesGroupName]: suitPathBaseAttributesSchema,
    }),
  }),
});
export type SuitSVG = z.infer<typeof suitSvgSchema>;

type SymbolAttributes = z.infer<typeof schema.elements.symbol.attributes>;
type PathAttributes = z.infer<typeof schema.elements.path.attributes>;

export type SuitSymbol = {
  [constants.attributesGroupName]: Required<
    Pick<
      SymbolAttributes,
      | typeof constants.AttributeNames.ID
      | typeof constants.AttributeNames.VIEW_BOX
    >
  >;
  [constants.ElementNames.PATH]: {
    [constants.attributesGroupName]: Required<
      Pick<
        PathAttributes,
        typeof constants.AttributeNames.D | typeof constants.AttributeNames.FILL
      >
    >;
  };
};

export type SuitUse = {
  [constants.attributesGroupName]: Required<
    Pick<
      UseAttributes,
      | typeof constants.AttributeNames.XLINK_HREF
      | typeof constants.AttributeNames.WIDTH
      | typeof constants.AttributeNames.HEIGHT
      | typeof constants.AttributeNames.X
      | typeof constants.AttributeNames.Y
    >
  > &
    Pick<UseAttributes, typeof constants.AttributeNames.TRANSFORM>;
};

export default { svg: suitSvgSchema };
