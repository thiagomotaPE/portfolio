export function focusSection(id: string) {
  const target = document.getElementById(id);
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}
