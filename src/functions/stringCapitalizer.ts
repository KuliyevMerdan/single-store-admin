export const stringCapitalizer = (word?: string) => {
  if (word) {
    const splittedWord = word?.split("");
    return `${splittedWord?.[0]?.toUpperCase()}${splittedWord
      ?.splice(1, splittedWord?.length - 1)
      ?.join("")}`;
  }
  return word;
};
