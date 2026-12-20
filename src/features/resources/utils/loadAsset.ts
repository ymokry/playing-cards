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

  let svg: SVGElement;

  try {
    svg = transform(content);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    throw new Error(`Cannot parse ${file.name} asset: ${message}`, {
      cause: error,
    });
  }

  const result = assetSchema.safeParse(svg);

  assert(
    result.success,
    `Cannot parse ${file.name} asset: ${getParsingErrorMessage(result.error)}`
  );

  return result.data;
};

export default loadAsset;
