export const handleEmptyCheck = (emptyValues: string[], type: string) => {
  if (emptyValues?.includes(type)) {
    let tempEmptyValues = [...emptyValues];
    tempEmptyValues = tempEmptyValues.filter((v) => v !== type);
    return tempEmptyValues;
  }
  return emptyValues;
};
