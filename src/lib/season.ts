/**
 * Christmas mode. The normal style is the default; between these two moments
 * <html> carries data-season="christmas" and the overrides in globals.css apply.
 * To run it again next year, change the dates. To stop it early, set `end` to a past date.
 */
export const CHRISTMAS = {
  start: '2026-12-30T00:00:00+02:00',
  // Runs through the whole of 3 January, Cairo time
  end: '2027-01-04T00:00:00+02:00',
};

const start = Date.parse(CHRISTMAS.start);
const end = Date.parse(CHRISTMAS.end);

export function isChristmas(now = Date.now()) {
  return now >= start && now < end;
}

/** Runs in <head> before first paint, so cached pages switch on time without a flash. */
export const seasonScript = `(function(){var n=Date.now();if(n>=${start}&&n<${end}&&!/^\\/(en|ar)\\/admin(\\/|$)/.test(location.pathname))document.documentElement.dataset.season='christmas'})()`;
