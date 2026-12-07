// Wall-clock helpers based on the macOS timezone rather than Chromium's bundled
// tz database (which can be stale after a DST rule change).

const DAY = 24 * 60 * 60 * 1000;

// Minutes west of UTC, same sign convention as Date.getTimezoneOffset().
const offsetMinutes = (): number => {
    const sys = window.electron?.getSystemTzOffset?.();
    return typeof sys === 'number' ? sys : new Date().getTimezoneOffset();
};

const localMs = (ms: number): number => ms - offsetMinutes() * 60000;

// Hours (0-23) of the given instant in the system timezone.
export const wallHours = (d: Date): number =>
    Math.floor((((localMs(d.getTime()) % DAY) + DAY) % DAY) / 3600000);

// Minutes (0-59) of the given instant in the system timezone.
export const wallMinutes = (d: Date): number =>
    Math.floor((((localMs(d.getTime()) % DAY) + DAY) % 3600000) / 60000);

// Instant for today (system timezone) at hours:minutes:00. Hours may exceed 23 (rolls over).
export const wallToday = (hours: number, minutes: number): Date => {
    const dayStart = Math.floor(localMs(Date.now()) / DAY) * DAY;
    return new Date(dayStart + hours * 3600000 + minutes * 60000 + offsetMinutes() * 60000);
};

export const ONE_DAY = DAY;
