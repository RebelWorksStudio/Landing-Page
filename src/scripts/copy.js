// Copy buttons: <button data-copy="text">Copy</button>. Shows "Copied!" for a moment.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers that block the async clipboard (e.g. http, older Safari).
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function flash(button, label = "Copied!") {
  const original = button.dataset.label ?? button.textContent;
  button.dataset.label = original;
  button.textContent = label;
  button.classList.add("is-done");
  clearTimeout(button._t);
  button._t = setTimeout(() => {
    button.textContent = original;
    button.classList.remove("is-done");
  }, 1600);
}

document.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-copy]");
  if (!button) return;
  const ok = await copyText(button.dataset.copy);
  flash(button, ok ? "Copied!" : "Copy failed");
});
