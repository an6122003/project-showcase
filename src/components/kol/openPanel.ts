/** Opens a panel over the page. The page behind stops scrolling and keeps its width when its scrollbar goes away. */
export function openPanel(panel: HTMLDialogElement | null) {
  if (!panel || panel.open) return;
  const root = document.documentElement;
  if (!document.querySelector('dialog[open]')) root.style.setProperty('--scrollbar', `${window.innerWidth - root.clientWidth}px`);
  panel.showModal();
}
