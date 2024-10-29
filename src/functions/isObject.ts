export const isObject = (obj: { label: string; value: any } | string | any) => {
  if (typeof obj === "object" && obj !== null && !Array.isArray(obj)) {
    return obj.value;
  }
  return obj;
};
