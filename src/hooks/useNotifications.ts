import { useEffect, useRef } from 'react';
import { useAppState } from '../context/AppContext';
import { calculateTodayStatus } from '../utils/streak';

export function useNotifications() {
  const { user, checkins } = useAppState();
  const permissionGranted = useRef(false);

  // Request permission on first load after onboarding
  useEffect(() => {
    if (!user) return;
    if (!('Notification' in window)) return;

    if (Notification.permission === 'default') {
      Notification.requestPermission().then((perm) => {
        permissionGranted.current = perm === 'granted';
      });
    } else {
      permissionGranted.current = Notification.permission === 'granted';
    }
  }, [user]);

  // Check periodically if the user hasn't submitted proof today
  useEffect(() => {
    if (!user || !permissionGranted.current) return;

    const interval = setInterval(() => {
      const status = calculateTodayStatus(user.lastCheckinDate, checkins);
      if (status === 'pending') {
        new Notification('1% Better', {
          body: "Don't forget to submit your daily proof!",
        });
      }
    }, 60 * 60 * 1000); // Check every hour

    return () => clearInterval(interval);
  }, [user, checkins]);

  // Warning after 1 missed day
  useEffect(() => {
    if (!user || !permissionGranted.current) return;
    if (user.consecutiveMisses === 1) {
      new Notification('1% Better', {
        body: "You missed yesterday. Don't lose your streak!",
      });
    }
  }, [user?.consecutiveMisses]);
}
