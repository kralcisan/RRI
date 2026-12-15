const button = document.getElementById("audio");
const sounds = {};
let enabled = true;
for (const name of ["pickup", "connect", "won", "lost"]) {
  sounds[name] = new Audio("assets/" + name + ".wav");
}

export function play(name) {
  if (!enabled) return;
  const sound = sounds[name];
  sound.currentTime = 0;
  // Brskalnik lahko blokira zvok. Vizualni namig ostane.
  sound.play().catch(() => {});
}

export function toggleSound() {
  enabled = !enabled;
  if (!enabled) stopSounds();
  button.textContent = enabled ? "M · Zvok vključen" : "M · Zvok izključen";
  button.setAttribute("aria-pressed", String(enabled));
}

export function stopSounds() {
  for (const sound of Object.values(sounds)) sound.pause();
}

button.addEventListener("click", () => {
  toggleSound();
  button.blur();
});
