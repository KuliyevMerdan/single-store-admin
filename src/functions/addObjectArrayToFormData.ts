export const addObjectArrayToFormData = (
  formData: any,
  arrayValue: any,
  key: string
) => {
  if (Array.isArray(arrayValue)) {
    arrayValue.forEach((item, index) => {
      Object.keys(item).forEach((itemKey) => {
        formData.append(`${key}[${index}][${itemKey}]`, String(item[itemKey]));
      });
    });
  }
  return formData;
};
