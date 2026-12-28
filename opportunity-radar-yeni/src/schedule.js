export function parseTime(value) {
  if (!value) return null;
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!m) throw new Error('DAILY_RUN_TIME_UTC must look like 06:10');
  return { hour: Number(m[1]), minute: Number(m[2]) };
}

export const todayAt = (time, now) =>
  new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), time.hour, time.minute));

// Due once the time has passed and no scheduled run has started since. Also catches up after a late start.
export const isDue = (db, time, now = new Date()) =>
  now >= todayAt(time, now) && !db.scheduledRunSince(todayAt(time, now).toISOString());

export function nextRun(db, time, now = new Date()) {
  const today = todayAt(time, now);
  if (now < today || isDue(db, time, now)) return today;
  return new Date(today.getTime() + 86_400_000);
}
