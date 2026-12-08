import { navigate } from 'astro:transitions/client';

function atEdge(direction, target) {
  const panel = target.closest?.('.project-preview');
  if (panel && (direction < 0 ? panel.scrollTop > 1 : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 2)) return false;
  const root = document.scrollingElement;
  return direction < 0 ? root.scrollTop <= 1 : root.scrollHeight - root.clientHeight - root.scrollTop <= 2;
}

let busy = false;
async function go(direction) {
  if (busy || document.querySelector('[role="dialog"]')) return;
  const links = [...document.querySelectorAll('.dock nav a')];
  const index = links.findIndex(link => link.hasAttribute('aria-current'));
  const target = links[index + direction];
  if (index < 0 || !target) return;
  busy = true;
  try {
    await navigate(target.href);
  } finally {
    busy = false;
  }
}

// A gesture that starts inside a long page stays on that page, including its momentum.
let lastWheel = -Infinity;
let edgeDirection = 0;
let distance = 0;
let projectGesture = false;
let projectStepped = false;
window.addEventListener('wheel', event => {
  if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  const now = performance.now();
  const direction = Math.sign(event.deltaY);
  if (now - lastWheel > 200) {
    edgeDirection = atEdge(direction, event.target) ? direction : 0;
    projectGesture = !!event.target.closest?.('.project-row');
    projectStepped = false;
    distance = 0;
  }
  lastWheel = now;
  if (!projectGesture && (direction !== edgeDirection || !atEdge(direction, event.target))) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  distance += Math.abs(event.deltaY) * unit;
  if (projectGesture) {
    if (distance >= 60 && !projectStepped) {
      projectStepped = true;
      const row = document.querySelector('.project[open]') || event.target.closest?.('.project');
      const next = direction > 0 ? row?.nextElementSibling : row?.previousElementSibling;
      if (next?.matches('.project')) next.open = true;
    }
    if (event.cancelable) event.preventDefault();
    return;
  }
  if (distance >= 60) {
    edgeDirection = 0;
    go(direction);
  }
}, { passive: false });

let start;
window.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? {
    x: event.touches[0].clientX, y: event.touches[0].clientY,
    top: atEdge(-1, event.target), bottom: atEdge(1, event.target),
  } : null;
}, { passive: true });
window.addEventListener('touchcancel', () => { start = null; });
window.addEventListener('touchend', event => {
  if (!start) return;
  const dy = start.y - event.changedTouches[0].clientY;
  const dx = start.x - event.changedTouches[0].clientX;
  if (Math.abs(dy) >= 70 && Math.abs(dy) > Math.abs(dx) && (dy > 0 ? start.bottom : start.top)) {
    go(Math.sign(dy));
  }
  start = null;
}, { passive: true });
