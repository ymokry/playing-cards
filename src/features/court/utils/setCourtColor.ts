import { Palette } from "@/data/constants";
import Svg, { type SVGElement } from "@/features/svg";
import updateAttributes from "@/features/svg/utils/updateAttributes";

const DEFAULT_COLOR = "currentColor";

const setCourtColor = (rawCourtInput: string): SVGElement =>
  Svg.parse(rawCourtInput, (content) => {
    updateAttributes(content, (attributes) => {
      Object.entries(attributes).forEach(([name, value]) => {
        if (value === DEFAULT_COLOR) {
          attributes[name] = Palette.BLACK;
        }
      });
    });
  });

export default setCourtColor;
