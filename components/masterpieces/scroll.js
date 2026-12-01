/** Gesture-only ceiling. Keyboard, history, anchors and browser zoom stay native. */
export const masterpiecesScrollSpeed = viewport => Math.max(480, Math.min(1100, viewport * 0.95));
export function masterpiecesScrollStep(remaining, elapsedMs, viewport) {
  const seconds = Math.max(0, Math.min(50, elapsedMs)) / 1000;
  return Math.sign(remaining) * Math.min(
    Math.abs(remaining),
    masterpiecesScrollSpeed(viewport) * seconds,
    Math.abs(remaining) * (1 - Math.exp(-seconds / 0.13)),
  );
}
export function mountMasterpiecesScroll(root, gsap, Observer, onIntent) {
  let target = scrollY, position = scrollY, lastWritten = scrollY, lastTick = 0, running = false;
  const originalTouchAction = root.style.touchAction;
  function syncZoom() {
    const next = (window.visualViewport?.scale ?? 1) > 1.01 ? 'auto' : 'pan-x pinch-zoom';
    if (root.style.touchAction === next) return;
    stop();
    root.style.touchAction = next;
  }
  syncZoom();
  window.visualViewport?.addEventListener('resize', syncZoom);
  function stop() {
    if (running) gsap.ticker.remove(tick);
    running = false;
    target = position = lastWritten = scrollY;
  }
  function blocked() {
    return document.hidden || !root.isConnected || !(root.checkVisibility ? root.checkVisibility() : root.getClientRects().length) || root.closest('[inert]') ||
      getComputedStyle(document.documentElement).overflowY === 'hidden';
  }
  function tick() {
    const now = performance.now(), elapsedMs = now - lastTick, current = scrollY;
    lastTick = now;
    // An explicit native jump (keyboard, history, focus or another control) wins.
    if (blocked() || Math.abs(current - lastWritten) > 2 || Math.abs(target - position) < 0.5) {
      stop();
      return;
    }
    position += masterpiecesScrollStep(target - position, elapsedMs, innerHeight);
    window.scrollTo({top: position, left: scrollX, behavior: 'instant'});
    lastWritten = scrollY;
  }
  function add(delta) {
    if (!delta || blocked()) return;
    onIntent();
    const current = scrollY, remaining = running ? target - current : 0;
    // Reversing a gesture responds immediately; never queue whole pages of momentum.
    const next = remaining && Math.sign(remaining) !== Math.sign(delta) ? delta : remaining + delta;
    const buffer = innerHeight * 0.3;
    const limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    target = Math.max(0, Math.min(limit, current + Math.max(-buffer, Math.min(buffer, next))));
    position = lastWritten = current;
    if (!running && Math.abs(target - current) >= 1) {
      running = true;
      lastTick = performance.now();
      gsap.ticker.add(tick);
    }
  }
  const observer = Observer.create({
    target: document,
    capture: true,
    type: 'wheel,touch',
    preventDefault: true,
    allowClicks: true,
    debounce: false,
    dragMinimum: 6,
    ignoreCheck(event) {
      const horizontalYear = event.type === 'wheel' && Math.abs(event.deltaY) < 1 && event.target.closest?.('.index-years');
      const skip = horizontalYear || event.ctrlKey || event.metaKey || event.touches?.length > 1 ||
        (window.visualViewport?.scale ?? 1) > 1.01 || blocked() ||
        event.target.closest?.('input,textarea,select,[contenteditable="true"],[role="dialog"],[data-artwork-dialog-shell]');
      if (skip) stop();
      return Boolean(skip);
    },
    onPress: stop,
    onChangeY(self) {
      add(self.deltaY * (self.event.type === 'wheel' ? 1 : -1));
    },
  });
  document.addEventListener('pointerdown', stop, true);
  window.addEventListener('keydown', stop, true);
  document.addEventListener('visibilitychange', stop);
  return {stop, destroy() {
    stop();
    observer.kill();
    window.visualViewport?.removeEventListener('resize', syncZoom);
    root.style.touchAction = originalTouchAction;
    document.removeEventListener('pointerdown', stop, true);
    window.removeEventListener('keydown', stop, true);
    document.removeEventListener('visibilitychange', stop);
  }};
}
