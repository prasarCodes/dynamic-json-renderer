export function buildSchema(value) {
  if (Array.isArray(value)) {
    return {
      type: "array",
      items: value.map(buildSchema),
    };
  }

  if (value !== null && typeof value === "object") {
    const children = {};
    for (const key in value) {
      children[key] = buildSchema(value[key]);
    }
    return { type: "object", children };
  }

  return {
    type: typeof value,
    value,
  };
}
