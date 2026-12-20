import { type RectAttributes, type UseAttributes } from "@/features/svg";

export type RectDef = {
  "@": Required<Pick<RectAttributes, "id" | "width" | "height">> &
    Pick<RectAttributes, "fill" | "stroke" | "rx" | "ry">;
};

export type RectUse = {
  "@": Pick<UseAttributes, "xlink:href" | "x" | "y">;
};
