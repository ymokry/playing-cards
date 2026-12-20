import { attributesGroupName } from "@/features/svg/data/constants";

type Attributes = Record<string, unknown>;

const updateAttributes = (
  node: unknown,
  update: (attributes: Attributes) => void
): void => {
  if (Array.isArray(node)) {
    node.forEach((item) => updateAttributes(item, update));
    return;
  }

  if (!node || typeof node !== "object") {
    return;
  }

  const record = node as Record<string, unknown>;
  const attributes = record[attributesGroupName];

  if (attributes && typeof attributes === "object") {
    update(attributes as Attributes);
  }

  Object.entries(record).forEach(([key, value]) => {
    if (key !== attributesGroupName) {
      updateAttributes(value, update);
    }
  });
};

export default updateAttributes;
