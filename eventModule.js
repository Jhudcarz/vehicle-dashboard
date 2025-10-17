// eventModule.js
export function registerButtonEvent(buttonId, handler) {
  const btn = document.getElementById(buttonId);
  btn.addEventListener('click', handler);
}
