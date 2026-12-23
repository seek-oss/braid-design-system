import assert from 'assert';

export type ChatMessageSentDate = Date | string | number;

const millisecondsPerMinute = 60 * 1000;
const millisecondsPerHour = 60 * millisecondsPerMinute;
const millisecondsPerDay = 24 * millisecondsPerHour;
export const relativeTimeWindowMs = millisecondsPerDay;

// A server clock can run slightly ahead of the reader's, which puts a message
// that was just sent in the future.
const clockSkewToleranceMs = millisecondsPerMinute;

const relativeDayFormat = new Intl.RelativeTimeFormat(undefined, {
  numeric: 'auto',
});

// `en-US` is used so `style: 'narrow'` produces compact units like "2m ago" and
// "3h ago" instead of longer forms like "2 min ago" / "3 hr ago" in locales
// such as `en-AU` and `en-GB`. Pass `formatTimeStamp` to localise or customise.
const relativeTimeFormat = new Intl.RelativeTimeFormat('en-US', {
  numeric: 'auto',
  style: 'narrow',
});

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

// `hourCycle` is set so the default is a 12-hour clock in every browser. Pass
// `formatTimeStamp` to use a different format.
const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h12',
});

const exactTimeFormat = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h12',
});

/**
 * The default exact date and time shown in the sent time tooltip.
 */
export const formatExactSentTime = (date: Date): string =>
  exactTimeFormat.format(date);

/**
 * Whether `date` falls within the last 24 hours relative to `now`, allowing for
 * a sender's clock that is slightly ahead.
 */
const isWithinRelativeTimeWindow = (date: Date, now: Date): boolean => {
  const diffMs = now.getTime() - date.getTime();

  return diffMs >= -clockSkewToleranceMs && diffMs < relativeTimeWindowMs;
};

/**
 * The default sent time: a relative time ("now", "2m ago", "3h ago") when
 * `date` is within the last 24 hours, otherwise a 12-hour clock in the reader's
 * language.
 */
export const formatSentTime = (date: Date, now: Date): string => {
  if (isWithinRelativeTimeWindow(date, now)) {
    const diffMs = Math.max(0, now.getTime() - date.getTime());
    const minutes = Math.floor(diffMs / millisecondsPerMinute);

    if (minutes === 0) {
      return relativeTimeFormat.format(0, 'second');
    }

    if (minutes < 60) {
      return relativeTimeFormat.format(-minutes, 'minute');
    }

    const hours = Math.floor(diffMs / millisecondsPerHour);

    return relativeTimeFormat.format(-hours, 'hour');
  }

  return timeFormat.format(date);
};

/**
 * Parses a `sentDate` the same way `ChatMessageTurn` does, and throws if it is not a valid date.
 * Returns `undefined` when no date is set.
 */
export const parseSentDate = (
  sentDate: ChatMessageSentDate | undefined,
): Date | undefined => {
  if (sentDate === undefined) {
    return undefined;
  }

  const date = new Date(sentDate);

  assert(
    !isNaN(date.getTime()),
    `sentDate of "${sentDate}" is not a valid date.`,
  );

  return date;
};

/**
 * The local calendar day as `YYYY-MM-DD`. Two dates share a key when they fall on the same local day.
 */
export const getDayKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// Whole days between two local calendar days, unaffected by daylight saving.
const dayNumber = (date: Date) =>
  Math.round(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) /
      millisecondsPerDay,
  );

const titleCase = (text: string) =>
  text.charAt(0).toLocaleUpperCase() + text.slice(1);

/**
 * "Today" or "Yesterday" for the current and previous local day, otherwise a date in the reader's locale.
 */
export const formatDayLabel = (date: Date, now: Date): string => {
  const daysAgo = dayNumber(now) - dayNumber(date);

  if (daysAgo === 0 || daysAgo === 1) {
    return titleCase(relativeDayFormat.format(0 - daysAgo, 'day'));
  }

  return dateFormat.format(date);
};
