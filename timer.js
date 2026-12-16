export function timer(bb, minutes, timestamp) {
  return {
    bb,
    level: 1,
    sec: minutes * 60,
    running: true,
    since: timestamp,
    spent: 0,
    base: 0,
  };
}
