import {  getTelegramData } from '@telegram-apps/telegram-ui/dist/helpers/telegram';

export const setBackgroundAsSecondary = () => {
  const telegramData = getTelegramData();
  if (!telegramData || !telegramData.themeParams.secondary_bg_color) {
    return 'var(--tg-theme-secondary-bg-color)'; 
  }

  telegramData.setBackgroundColor(telegramData.themeParams.secondary_bg_color);
};
