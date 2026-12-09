import { LocalNotifications } from '@capacitor/local-notifications';

export function reminderIdFor(expedienteId: string): number {
  let hash = 0;
  for (let i = 0; i < expedienteId.length; i += 1) {
    hash = (Math.imul(hash, 31) + expedienteId.charCodeAt(i)) | 0;
  }
  const id = Math.abs(hash) % 2147483646;
  return id === 0 ? 1 : id;
}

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
      await this.cancelReminder(id);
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
  },

  async cancelReminder(id: number): Promise<void> {
    try {
      await LocalNotifications.cancel({ notifications: [{ id }] });
    } catch {
      /* El plugin no está disponible en el navegador. */
    }
  },

  async cancelAll(): Promise<void> {
    try {
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length === 0) return;
      await LocalNotifications.cancel({
        notifications: pending.notifications.map(item => ({ id: item.id }))
      });
    } catch {
      /* El plugin no está disponible en el navegador. */
    }
  }
};
