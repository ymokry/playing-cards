import { z } from "zod";
import { schema, constants } from "@/features/svg";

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

const suitSymbolSchema = z.strictObject({
  [constants.attributesGroupName]: schema.elements[
    constants.ElementNames.SYMBOL
  ].attributes
    .pick({
      [constants.AttributeNames.ID]: true,
      [constants.AttributeNames.VIEW_BOX]: true,
    })
    .required(),
  [constants.ElementNames.PATH]: z.strictObject({
    [constants.attributesGroupName]: suitPathBaseAttributesSchema.extend(
      pathAttributesSchema
        .pick({ [constants.AttributeNames.FILL]: true })
        .required().shape
    ),
  }),
});
export type SuitSymbol = z.infer<typeof suitSymbolSchema>;

const useAttributesSchema =
  schema.elements[constants.ElementNames.USE].attributes;

const suitUseSchema = z.strictObject({
  [constants.attributesGroupName]: useAttributesSchema
    .pick({
      [constants.AttributeNames.XLINK_HREF]: true,
      [constants.AttributeNames.WIDTH]: true,
      [constants.AttributeNames.HEIGHT]: true,
      [constants.AttributeNames.X]: true,
      [constants.AttributeNames.Y]: true,
    })
    .required()
    .extend(
      useAttributesSchema.pick({ [constants.AttributeNames.TRANSFORM]: true })
        .shape
    ),
});
export type SuitUse = z.infer<typeof suitUseSchema>;

export default {
  svg: suitSvgSchema,
  symbol: suitSymbolSchema,
  use: suitUseSchema,
};
