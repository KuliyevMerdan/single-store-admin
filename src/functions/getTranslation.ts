export const getTranslation = (
  item: any,
  type = "name",
  lng: string,
) => {
  if (!item || !item[type]) return "";

  const languages = [lng, "tk", "ru", "en"];
  
  for (const lang of languages) {
      if (item[type][lang]) {
          return item[type][lang];
      }
  }

  return "";
};