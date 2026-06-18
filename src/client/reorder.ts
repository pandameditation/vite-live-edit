// Element reordering — keyboard shortcuts when an element is selected

import { getSelected, selectElement } from './selector.js';
import { sendEdit } from './ws.js';
import { shadowParent, closestWithSrc, firstChildWithSrc } from './dom.js';

let listening = false;

export function initReorder() {
  if (listening) return;
  listening = true;
  document.addEventListener('keydown', onKey);
}

export function destroyReorder() {
  listening = false;
  document.removeEventListener('keydown', onKey);
}

function onKey(e: KeyboardEvent) {
  const el = getSelected();
  if (!el || !el.dataset.liveSrc) return;
  const src = el.dataset.liveSrc;

  // Arrow Up/Down: reorder within siblings
  if (e.key === 'ArrowUp' && !e.shiftKey) {
    e.preventDefault();
    moveInDom(el, 'up');
    sendEdit({ type: 'edit:move', src, direction: 'up' });
  } else if (e.key === 'ArrowDown' && !e.shiftKey) {
    e.preventDefault();
    moveInDom(el, 'down');
    sendEdit({ type: 'edit:move', src, direction: 'down' });
  }
  // Shift+Arrow: reparent (move out of / into nesting level)
  else if (e.key === 'ArrowUp' && e.shiftKey) {
    e.preventDefault();
    reparentInDom(el, 'out');
    sendEdit({ type: 'edit:reparent', src, direction: 'out' });
  } else if (e.key === 'ArrowDown' && e.shiftKey) {
    e.preventDefault();
    reparentInDom(el, 'in');
    sendEdit({ type: 'edit:reparent', src, direction: 'in' });
  }
  // Enter: select first child; Shift+Enter: select parent
  else if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const child = firstChildWithSrc(el);
    if (child) selectElement(child);
  } else if (e.key === 'Enter' && e.shiftKey) {
    e.preventDefault();
    const parent = closestWithSrc(shadowParent(el));
    if (parent) selectElement(parent);
  }
  // Escape: deselect
  else if (e.key === 'Escape') {
    e.preventDefault();
    selectElement(null);
  }
}

/** Immediate DOM reorder for visual feedback (server confirms via HMR) */
function moveInDom(el: HTMLElement, dir: 'up' | 'down') {
  const parent = el.parentElement;
  if (!parent) return;
  if (dir === 'up') {
    const prev = el.previousElementSibling;
    if (prev) parent.insertBefore(el, prev);
  } else {
    const next = el.nextElementSibling;
    if (next) parent.insertBefore(next, el);
  }
}

/** Immediate DOM reparent for visual feedback */
function reparentInDom(el: HTMLElement, dir: 'out' | 'in') {
  const parent = el.parentElement;
  if (!parent) return;
  if (dir === 'out') {
    // Move element before its parent
    const grandparent = parent.parentElement;
    if (grandparent) grandparent.insertBefore(el, parent);
  } else {
    // Move element into next sibling
    const next = el.nextElementSibling;
    if (next) next.insertBefore(el, next.firstChild);
  }
}
