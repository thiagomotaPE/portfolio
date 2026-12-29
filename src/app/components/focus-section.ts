export function focusSection(id: string) {
  const target = document.getElementById(id);
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    const container = target.closest('app-footer') ?? target;
    for (const animation of container.getAnimations({ subtree: true })) {
      if (animation instanceof CSSTransition) continue;
      if (animation.effect?.getComputedTiming().iterations === 1) animation.finish();
    }
  }
}
