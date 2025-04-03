export const filterDataForEdit = (
  oldData: Record<string, any>,
  newData: Record<string, any>,
  shouldNullEmptyArray = true
): Record<string, any> => {
  for (const key of Object.keys(oldData)) {
    if (oldData[key] === undefined) {
      oldData[key] = null;
    }
  }
  for (const key of Object.keys(newData)) {
    if (newData[key] === undefined && key !== "password") {
      newData[key] = null;
    }
  }
  const filteredData: Record<string, any> = {};
  for (const key of Object.keys(newData)) {
    if (JSON.stringify(oldData[key]) !== JSON.stringify(newData[key])) {
      if (
        // newData[key] === "" ||
        JSON.stringify(newData[key]) === "[]" &&
        shouldNullEmptyArray
      ) {
        newData[key] = null;
      }
      filteredData[key] = newData[key];
    }
  }
  return filteredData;
};
