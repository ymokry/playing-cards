import { z } from "zod";
import { schema, constants } from "@/features/svg";

const pathAttributesSchema =
  schema.elements[constants.ElementNames.PATH].attributes;

const patternPathAttributesSchema = pathAttributesSchema.pick({
  [constants.AttributeNames.D]: true,
  [constants.AttributeNames.FILL_RULE]: true,
});

const patternSvgSchema = z.strictObject({
  [constants.ElementNames.SVG]: z.strictObject({
    [constants.attributesGroupName]: schema.elements[
      constants.ElementNames.SVG
    ].attributes
      .pick({
        [constants.AttributeNames.XMLNS]: true,
        [constants.AttributeNames.HEIGHT]: true,
        [constants.AttributeNames.WIDTH]: true,
      })
      .required(),
    [constants.ElementNames.PATH]: z.strictObject({
      [constants.attributesGroupName]: patternPathAttributesSchema,
    }),
  }),
});
export type PatternSVG = z.infer<typeof patternSvgSchema>;

const patternSchema = z.strictObject({
  [constants.attributesGroupName]:
    schema.elements[constants.ElementNames.PATTERN].attributes,
  [constants.ElementNames.PATH]: z.strictObject({
    [constants.attributesGroupName]: patternPathAttributesSchema.extend({
      [constants.AttributeNames.FILL]:
        schema.attributes[constants.AttributeNames.FILL],
    }),
  }),
});
export type PatternDef = z.infer<typeof patternSchema>;

const patternRectSchema = z.strictObject({
  [constants.attributesGroupName]: schema.elements[
    constants.ElementNames.RECT
  ].attributes
    .pick({
      [constants.AttributeNames.WIDTH]: true,
      [constants.AttributeNames.HEIGHT]: true,
      [constants.AttributeNames.X]: true,
      [constants.AttributeNames.Y]: true,
      [constants.AttributeNames.FILL]: true,
    })
    .required()
    .extend(
      schema.elements[constants.ElementNames.RECT].attributes.pick({
        [constants.AttributeNames.RX]: true,
        [constants.AttributeNames.RY]: true,
      }).shape
    ),
});
export type PatternRect = z.infer<typeof patternRectSchema>;

export default {
  svg: patternSvgSchema,
  pattern: patternSchema,
  rect: patternRectSchema,
};
