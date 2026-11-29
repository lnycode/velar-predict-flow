/**
 * Native check-in reminders during an active attack.
 * No-ops on web; uses Capacitor Local Notifications on iOS/Android.
 */
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const IDS = [9101, 9102, 9103];
const HOURS = [2, 4, 12];

export async function scheduleAttackCheckIns(start: Date) {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return;
    await LocalNotifications.schedule({
      notifications: HOURS.map((h, i) => ({
        id: IDS[i],
        title: 'Attack check-in',
        body: `Your attack has lasted ${h} hours. Review medication timing and log any changes.`,
        schedule: { at: new Date(start.getTime() + h * 3600_000) },
        extra: { route: '/sos' },
      })),
    });
  } catch { /* ignore */ }
}

export async function cancelAttackCheckIns() {
  if (!Capacitor.isNativePlatform()) return;
  try { await LocalNotifications.cancel({ notifications: IDS.map(id => ({ id })) }); } catch { /* ignore */ }
}
