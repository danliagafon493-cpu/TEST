import * as Notifications from 'expo-notifications';
import { recommendationByEnergy } from '../utils/streak';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const scheduleSmartReminder = async (energy: number, hour = 19) => {
  const recommended = recommendationByEnergy(energy);
  const body =
    recommended === 'mini'
      ? 'Сегодня низкая энергия. Сделай мини-версию привычки 💛'
      : recommended === 'normal'
      ? 'Поддержи прогресс: отметь NORMAL сегодня.'
      : 'День для рывка: попробуй MAX уровень 🚀';

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'FlexHabit reminder',
      body,
    },
    trigger: {
      hour,
      minute: 0,
      repeats: true,
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
    },
  });
};
