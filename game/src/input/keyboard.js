export function bindKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    if (event.key === "Backspace") { event.preventDefault(); handlers.back(); }
    else if (event.key === "Escape") handlers.clear();
    else if (/^[a-zA-Z]$/.test(event.key)) handlers.letter(event.key.toUpperCase());
    else if (event.key === "Enter") handlers.enter();
  });
}
