// Estado global (sem provider) do modal "Pague um café" — mesmo padrão do toast.js.
let open = false;
const listeners = new Set();

function emit() {
  listeners.forEach((l) => l());
}

export function openSupport(source) {
  open = true;
  emit();
  // Evento do Simple Analytics, para saber se alguém usa o botão.
  try {
    window.sa_event?.("support_open", { source });
  } catch {
    /* analytics bloqueado: ignora */
  }
}

export function closeSupport() {
  open = false;
  emit();
}

export function subscribeSupport(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function isSupportOpen() {
  return open;
}
