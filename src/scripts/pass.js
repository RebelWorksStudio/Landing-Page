import { copyText, flash } from "./copy.js";

(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const form = $("[data-form]"), input = $("#pass-name"), error = $("[data-error]");
  const stepForm = $('[data-step="form"]'), stepTicket = $('[data-step="ticket"]');
  const card = $("[data-card]");
  const field = (name) => form.elements.namedItem(name);

  // Arriving from an "Ask to buy" button: /pass?type=asset&item=Dance%20Floor
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  if (type && [...field("type").options].some((o) => o.value === type)) field("type").value = type;
  if (params.get("item")) field("item").value = params.get("item").slice(0, 60);

  // small stable hash so the same name always gets the same pass number and code
  const hash = (str) => {
    let h = 2166136261;
    for (const ch of str.toLowerCase()) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  // decorative 7x7 block code built from the hash (not a scannable QR)
  const blockCode = (seed) => {
    let s = seed || 1, cells = "";
    const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) >>> 0) / 4294967296);
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const corner = (x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4);
      if (corner || rnd() > 0.5) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg viewBox="-0.5 -0.5 8 8" width="72" height="72"><rect x="-0.5" y="-0.5" width="8" height="8" fill="#fff"/><g fill="#291e2e">${cells}</g></svg>`;
  };

  const show = (step) => {
    stepForm.hidden = step !== "form";
    stepTicket.hidden = step !== "ticket";
    card.classList.toggle("is-ticket", step === "ticket");
  };

  let passText = "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!name) { error.hidden = false; input.focus(); return; }
    error.hidden = true;

    const typeLabel = field("type").selectedOptions[0].textContent;
    const item = field("item").value.trim();
    const budget = field("budget").value;
    const deadline = field("deadline").value;
    const brief = field("brief").value.trim();
    const no = `#RW-${String(hash(name) % 10000).padStart(4, "0")}`;

    passText = [
      `REBEL PASS ${no}`,
      `Name: ${name}`,
      `Order: ${typeLabel}${item ? ` (${item})` : ""}`,
      `Budget: ${budget}`,
      `When: ${deadline}`,
      ...(brief ? [`Details: ${brief}`] : []),
    ].join("\n");

    $("[data-name]").textContent = name;
    $("[data-no]").textContent = no;
    $("[data-type]").textContent = item || typeLabel;
    $("[data-budget]").textContent = budget;
    $("[data-code]").innerHTML = blockCode(hash(name));

    const subject = `Rebel Pass ${no}: ${typeLabel}${item ? ` (${item})` : ""}`;
    $("[data-send-email]").href =
      `mailto:${stepTicket.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(passText)}`;
    $("[data-hint]").hidden = true;

    card.classList.remove("flip");
    void card.offsetWidth; // restart the flip animation
    card.classList.add("flip");
    show("ticket");
  });

  $("[data-send-discord]")?.addEventListener("click", async (e) => {
    const button = e.currentTarget; // currentTarget is null after the await
    const ok = await copyText(passText);
    flash(button, ok ? "Pass copied!" : "Copy failed");
    $("[data-hint]").hidden = false;
  });

  input.addEventListener("input", () => { if (input.value.trim()) error.hidden = true; });
  $("[data-edit]").addEventListener("click", () => { show("form"); input.focus(); input.select(); });
})();
