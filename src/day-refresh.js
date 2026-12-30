export function nextMidnightDelay(now) {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return midnight - now;
}

export function watchDay(render) {
  let day = new Date().toDateString();
  let timer;
  function check() {
    clearTimeout(timer);
    const now = new Date();
    if (day !== now.toDateString()) {
      day = now.toDateString();
      render();
    }
    timer = setTimeout(check, nextMidnightDelay(now));
  }
  document.addEventListener("visibilitychange", check);
  check();
}
