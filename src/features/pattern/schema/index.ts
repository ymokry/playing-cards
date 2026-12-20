import { z } from "zod";
import { schema, constants, type RectAttributes } from "@/features/svg";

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

type PatternAttributes = z.infer<typeof schema.elements.pattern.attributes>;
type PathAttributes = z.infer<typeof schema.elements.path.attributes>;

export type PatternDef = {
  [constants.attributesGroupName]: PatternAttributes;
  [constants.ElementNames.PATH]: {
    [constants.attributesGroupName]: Required<
      Pick<
        PathAttributes,
        typeof constants.AttributeNames.D | typeof constants.AttributeNames.FILL
      >
    > &
      Pick<PathAttributes, typeof constants.AttributeNames.FILL_RULE>;
  };
};

export type PatternRect = {
  [constants.attributesGroupName]: Required<
    Pick<
      RectAttributes,
      | typeof constants.AttributeNames.WIDTH
      | typeof constants.AttributeNames.HEIGHT
      | typeof constants.AttributeNames.X
      | typeof constants.AttributeNames.Y
      | typeof constants.AttributeNames.FILL
    >
  > &
    Pick<
      RectAttributes,
      typeof constants.AttributeNames.RX | typeof constants.AttributeNames.RY
    >;
};

export default { svg: patternSvgSchema };
