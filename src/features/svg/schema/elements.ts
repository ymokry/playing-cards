import { z } from "zod";

import {
  AttributeNames,
  attributesGroupName,
  ElementNames,
} from "@/features/svg/data/constants";
import Attributes from "@/features/svg/schema/attributes";

const useAttributesSchema = z.strictObject({
  [AttributeNames.XLINK_HREF]: Attributes[AttributeNames.XLINK_HREF],
  [AttributeNames.FILL]: Attributes[AttributeNames.FILL].optional(),
  [AttributeNames.STROKE]: Attributes[AttributeNames.STROKE].optional(),
  [AttributeNames.WIDTH]: Attributes[AttributeNames.WIDTH].optional(),
  [AttributeNames.HEIGHT]: Attributes[AttributeNames.HEIGHT].optional(),
  [AttributeNames.X]: Attributes[AttributeNames.X].optional(),
  [AttributeNames.Y]: Attributes[AttributeNames.Y].optional(),
  [AttributeNames.TRANSFORM]: Attributes[AttributeNames.TRANSFORM].optional(),
});

const useContentSchema = z.strictObject({
  [attributesGroupName]: useAttributesSchema,
});

const useElementSchema = z.strictObject({
  [ElementNames.USE]: z.union([
    useContentSchema,
    useContentSchema.array().nonempty(),
  ]),
});

const rectAttributesSchema = z.strictObject({
  [AttributeNames.ID]: Attributes[AttributeNames.ID].optional(),
  [AttributeNames.WIDTH]: Attributes[AttributeNames.WIDTH],
  [AttributeNames.HEIGHT]: Attributes[AttributeNames.HEIGHT],
  [AttributeNames.FILL]: Attributes[AttributeNames.FILL].optional(),
  [AttributeNames.X]: Attributes[AttributeNames.X].optional(),
  [AttributeNames.Y]: Attributes[AttributeNames.Y].optional(),
  [AttributeNames.RX]: Attributes[AttributeNames.RX].optional(),
  [AttributeNames.RY]: Attributes[AttributeNames.RY].optional(),
  [AttributeNames.STROKE]: Attributes[AttributeNames.STROKE].optional(),
});

const rectContentSchema = z.strictObject({
  [attributesGroupName]: rectAttributesSchema,
});

const rectWithIDContentSchema = z.strictObject({
  [attributesGroupName]: rectAttributesSchema.extend({
    [AttributeNames.ID]: Attributes[AttributeNames.ID],
  }),
});

const rectElementSchema = z.strictObject({
  [ElementNames.RECT]: z.union([
    rectContentSchema,
    rectContentSchema.array().nonempty(),
  ]),
});

const rectWithIDElementSchema = z.strictObject({
  [ElementNames.RECT]: z.union([
    rectWithIDContentSchema,
    rectWithIDContentSchema.array().nonempty(),
  ]),
});

const pathAttributesSchema = z.strictObject({
  [AttributeNames.D]: Attributes[AttributeNames.D],
  [AttributeNames.FILL]: Attributes[AttributeNames.FILL].optional(),
  [AttributeNames.FILL_RULE]: Attributes[AttributeNames.FILL_RULE].optional(),
  [AttributeNames.STROKE]: Attributes[AttributeNames.STROKE].optional(),
  [AttributeNames.STROKE_WIDTH]:
    Attributes[AttributeNames.STROKE_WIDTH].optional(),
  [AttributeNames.STROKE_LINECAP]:
    Attributes[AttributeNames.STROKE_LINECAP].optional(),
  [AttributeNames.STROKE_LINEJOIN]:
    Attributes[AttributeNames.STROKE_LINEJOIN].optional(),
});

const pathContentSchema = z.strictObject({
  [attributesGroupName]: pathAttributesSchema,
});

const pathElementSchema = z.strictObject({
  [ElementNames.PATH]: z.union([
    pathContentSchema,
    pathContentSchema.array().nonempty(),
  ]),
});

const gAttributesSchema = z.strictObject({
  [AttributeNames.ID]: Attributes[AttributeNames.ID],
  [AttributeNames.TRANSFORM]: Attributes[AttributeNames.TRANSFORM].optional(),
});

const gContentSchema = z
  .strictObject({
    [attributesGroupName]: gAttributesSchema,
  })
  .extend(useElementSchema.partial().shape)
  .extend(rectElementSchema.partial().shape)
  .extend(pathElementSchema.partial().shape);

const gElementSchema = z.strictObject({
  [ElementNames.G]: z.union([
    gContentSchema,
    gContentSchema.array().nonempty(),
  ]),
});

const symbolAttributesSchema = z.strictObject({
  [AttributeNames.ID]: Attributes[AttributeNames.ID],
  [AttributeNames.VIEW_BOX]: Attributes[AttributeNames.VIEW_BOX].optional(),
  [AttributeNames.WIDTH]: Attributes[AttributeNames.WIDTH].optional(),
  [AttributeNames.HEIGHT]: Attributes[AttributeNames.HEIGHT].optional(),
  [AttributeNames.FILL]: Attributes[AttributeNames.FILL].optional(),
  [AttributeNames.PRESERVE_ASPECT_RATIO]:
    Attributes[AttributeNames.PRESERVE_ASPECT_RATIO].optional(),
});

const symbolDimensionlessAttributesSchema = symbolAttributesSchema.omit({
  [AttributeNames.VIEW_BOX]: true,
  [AttributeNames.WIDTH]: true,
  [AttributeNames.HEIGHT]: true,
});

const symbolContentSchema = z
  .strictObject({
    [attributesGroupName]: z.union([
      symbolDimensionlessAttributesSchema.extend(
        symbolAttributesSchema
          .pick({ [AttributeNames.VIEW_BOX]: true })
          .required().shape
      ),
      symbolDimensionlessAttributesSchema.extend(
        symbolAttributesSchema
          .pick({ [AttributeNames.WIDTH]: true, [AttributeNames.HEIGHT]: true })
          .required().shape
      ),
    ]),
  })
  .extend(useElementSchema.partial().shape)
  .extend(rectElementSchema.partial().shape)
  .extend(pathElementSchema.partial().shape)
  .extend(gElementSchema.partial().shape);

const symbolElementSchema = z.strictObject({
  [ElementNames.SYMBOL]: z.union([
    symbolContentSchema,
    symbolContentSchema.array().nonempty(),
  ]),
});

const patternAttributesSchema = z.strictObject({
  [AttributeNames.ID]: Attributes[AttributeNames.ID],
  [AttributeNames.WIDTH]: Attributes[AttributeNames.WIDTH],
  [AttributeNames.HEIGHT]: Attributes[AttributeNames.HEIGHT],
  [AttributeNames.PATTERN_UNITS]: Attributes[AttributeNames.PATTERN_UNITS],
});

const patternContentSchema = z
  .strictObject({
    [attributesGroupName]: patternAttributesSchema,
  })
  .extend(pathElementSchema.partial().shape);

const patternElementSchema = z.strictObject({
  [ElementNames.PATTERN]: z.union([
    patternContentSchema,
    patternContentSchema.array().nonempty(),
  ]),
});

const defsContentSchema = symbolElementSchema
  .extend(rectWithIDElementSchema.shape)
  .extend(patternElementSchema.shape)
  .partial();

const defsElementSchema = z.strictObject({
  [ElementNames.DEFS]: defsContentSchema,
});

const svgAttributesSchema = z.strictObject({
  [AttributeNames.XMLNS]: Attributes[AttributeNames.XMLNS],
  [AttributeNames.VIEW_BOX]: Attributes[AttributeNames.VIEW_BOX].optional(),
  [AttributeNames.WIDTH]: Attributes[AttributeNames.WIDTH].optional(),
  [AttributeNames.HEIGHT]: Attributes[AttributeNames.HEIGHT].optional(),
  [AttributeNames.XMLNS_XLINK]:
    Attributes[AttributeNames.XMLNS_XLINK].optional(),
  [AttributeNames.FILL]: Attributes[AttributeNames.FILL].optional(),
});

const svgDimensionlessAttributesSchema = svgAttributesSchema.omit({
  [AttributeNames.VIEW_BOX]: true,
  [AttributeNames.WIDTH]: true,
  [AttributeNames.HEIGHT]: true,
});

const svgContentSchema = z
  .strictObject({
    [attributesGroupName]: z.union([
      svgDimensionlessAttributesSchema.extend(
        svgAttributesSchema.pick({ [AttributeNames.VIEW_BOX]: true }).required()
          .shape
      ),
      svgDimensionlessAttributesSchema.extend(
        svgAttributesSchema
          .pick({ [AttributeNames.WIDTH]: true, [AttributeNames.HEIGHT]: true })
          .required().shape
      ),
    ]),
  })
  .extend(useElementSchema.partial().shape)
  .extend(rectElementSchema.partial().shape)
  .extend(pathElementSchema.partial().shape)
  .extend(gElementSchema.partial().shape)
  .extend(defsElementSchema.partial().shape);

const svgElementSchema = z.strictObject({
  [ElementNames.SVG]: svgContentSchema,
});

export default {
  [ElementNames.SVG]: {
    attributes: svgAttributesSchema,
    content: svgContentSchema,
    element: svgElementSchema,
  },
  [ElementNames.DEFS]: {
    content: defsContentSchema,
    element: defsElementSchema,
  },
  [ElementNames.PATTERN]: {
    attributes: patternAttributesSchema,
    content: patternContentSchema,
    element: patternElementSchema,
  },
  [ElementNames.SYMBOL]: {
    attributes: symbolAttributesSchema,
    content: symbolContentSchema,
    element: symbolElementSchema,
  },
  [ElementNames.G]: {
    attributes: gAttributesSchema,
    content: gContentSchema,
    element: gElementSchema,
  },
  [ElementNames.RECT]: {
    attributes: rectAttributesSchema,
    content: rectContentSchema,
    contentWithId: rectWithIDContentSchema,
    element: rectElementSchema,
  },
  [ElementNames.PATH]: {
    attributes: pathAttributesSchema,
    content: pathContentSchema,
    element: pathElementSchema,
  },
  [ElementNames.USE]: {
    attributes: useAttributesSchema,
    content: useContentSchema,
    element: useElementSchema,
  },
};
