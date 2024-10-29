export type TButtonLoading = {
  save?: boolean;
  delete?: boolean;
  download?: boolean;
  submit?: boolean;
  ok?: boolean;
  accept?: boolean;
  reject?: boolean;
};

export type TItem<T> = {
  data: T;
  isLoading: boolean;
  isError: boolean;
};

export type TOption = {
  value: string | number | null;
  label: string | number;
  key?: string | number;
};

export type TImage = {
  localImage?: string;
  serverImage?: string;
  imageUpload?: any;
};
