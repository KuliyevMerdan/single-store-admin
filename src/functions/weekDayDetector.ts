import i18n from "../plugins/reactI18n";

export const weekDayDetector = (weekDay: number) => {
  switch (weekDay) {
    case 0:
      return i18n.t("Sunday");
    case 1:
      return i18n.t("Monday");
    case 2:
      return i18n.t("Tuesday");
    case 3:
      return i18n.t("Wednesday");
    case 4:
      return i18n.t("Thursday");
    case 5:
      return i18n.t("Friday");
    case 6:
      return i18n.t("Saturday");
    default:
      return i18n.t("Invalid day");
  }
};
