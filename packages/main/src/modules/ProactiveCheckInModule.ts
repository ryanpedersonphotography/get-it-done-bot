import type {AppModule} from '../AppModule.js';
import {ModuleContext} from '../ModuleContext.js';
import {Notification, powerMonitor} from 'electron';

class ProactiveCheckInModule implements AppModule {
  private timer: NodeJS.Timeout | null = null;

  async enable({app}: ModuleContext): Promise<void> {
    await app.whenReady();
    this.scheduleNextCheckIn();

    powerMonitor.on('resume', () => {
      console.log('App resumed, rescheduling check-in');
      this.scheduleNextCheckIn();
    });
  }

  private scheduleNextCheckIn() {
    if (this.timer) clearTimeout(this.timer);

    const now = new Date();
    const currentHour = now.getHours();
    
    // Default to a 2-4 hour wait if we're in business hours (9-18)
    // Otherwise, wait until 9 AM tomorrow
    let msUntilNext = 0;

    if (currentHour >= 9 && currentHour < 18) {
      // Random interval between 2 and 4 hours
      const hours = Math.random() * (4 - 2) + 2;
      msUntilNext = hours * 60 * 60 * 1000;
      console.log(`Scheduling next proactive check-in in ${hours.toFixed(1)} hours`);
    } else {
      // It's after 6 PM or before 9 AM
      const target = new Date(now);
      if (currentHour >= 18) {
        target.setDate(now.getDate() + 1);
      }
      target.setHours(9, 0, 0, 0);
      msUntilNext = target.getTime() - now.getTime();
      console.log(`Outside business hours. Scheduling next check-in for 9:00 AM (${(msUntilNext / 3600000).toFixed(1)} hours from now)`);
    }

    this.timer = setTimeout(() => {
      this.sendNotification();
      this.scheduleNextCheckIn();
    }, msUntilNext);
  }

  private sendNotification() {
    if (Notification.isSupported()) {
      const messages = [
        "Hey! How's that project going?",
        "Time for a quick status update?",
        "Any new risks on the horizon?",
        "Did you finish that task you were working on?",
        "I'm here if you need to brainstorm next steps!"
      ];
      const message = messages[Math.floor(Math.random() * messages.length)];
      
      new Notification({
        title: 'PM Avatar',
        body: message,
      }).show();
    }
  }
}

export function createProactiveCheckInModule() {
  return new ProactiveCheckInModule();
}
