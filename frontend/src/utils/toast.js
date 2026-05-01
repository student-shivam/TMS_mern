export function toastSuccess(message, options = {}) {
  const event = new CustomEvent("ttm-toast", { detail: { type: "success", message, ...options } });
  window.dispatchEvent(event);
}

export function toastError(message, options = {}) {
  const event = new CustomEvent("ttm-toast", { detail: { type: "error", message, ...options } });
  window.dispatchEvent(event);
}
