import { LocalNotifications } from '@capacitor/local-notifications';

export const notificationsService = {
  async requestPermission(): Promise<boolean> {
    try {
      const status = await LocalNotifications.requestPermissions();
      return status.display === 'granted';
    } catch {
      return false;
    }
  },

  async scheduleReminder(id: number, title: string, body: string, atDate: Date): Promise<boolean> {
    try {
      const hasPermission = await this.requestPermission();
      if (!hasPermission) return false;

      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title,
            body,
            schedule: { at: atDate },
            sound: undefined,
            attachments: undefined,
            actionTypeId: '',
            extra: null
          }
        ]
      });
      return true;
    } catch (e) {
      console.warn('Local notification not supported or denied', e);
      return false;
    }
  }
};
