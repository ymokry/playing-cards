import Svg, {
  constants as svgConstants,
  type SVGElement,
} from "@/features/svg";
import updateAttributes from "@/features/svg/utils/updateAttributes";

const DEFAULT_COLOR = "currentColor";

const removeDefaultRankStroke = (rawRankInput: string): SVGElement =>
  Svg.parse(rawRankInput, (content) => {
    updateAttributes(content, (attributes) => {
      if (attributes[svgConstants.AttributeNames.STROKE] === DEFAULT_COLOR) {
        delete attributes[svgConstants.AttributeNames.STROKE];
      }
    });
  });

export default removeDefaultRankStroke;
