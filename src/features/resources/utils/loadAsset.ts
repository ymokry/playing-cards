import assert from "node:assert";
import { type BunFile } from "bun";
import { type ZodType } from "zod";
import Svg, { type SVGElement } from "@/features/svg";
import { getParsingErrorMessage } from "@/utils/schema";

const loadAsset = async <Type>(
  file: BunFile,
  assetSchema: ZodType<Type>,
  transform: (content: string) => SVGElement = Svg.parse
): Promise<Type> => {
  const canRead = await file.exists();

  assert(canRead, `Cannot find ${file.name} asset`);

  const content = await file.text();
  const svg = transform(content);
  const result = assetSchema.safeParse(svg);

  assert(result.success, getParsingErrorMessage(result.error));

  return result.data;
};

export default loadAsset;
