import { TImage } from "./general";

export type TShop = {
  description?: string;
  imageUrl?: string;
  shopName?: string;
  location?: TLocation;
  id?: number | string;
  image?: TImage;
  username?: string;
  phoneNumber?: string;
  workingHours?: TWorkingHour[];
  address?: string;
};

export type TWorkingHour = {
  weekDay?: number;
  startTime?: any;
  endTime?: any;
  id?: number;
};
export type TLocation = {
  lng?: number;
  lat?: number;
};
