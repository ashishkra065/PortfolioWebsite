// Keep platform features (focus trapping, form validation and anchor navigation)
// native. Event listeners share a lifetime with the mounted page.
export function bindPortfolio(email: string) {
  const controller = new AbortController();
  const { signal } = controller;
  const root = document.documentElement;
  const theme = document.querySelector<HTMLButtonElement>(".theme")!;
  const menu = document.querySelector<HTMLButtonElement>(".hamburger")!;
  const nav = document.querySelector<HTMLElement>("#navigation")!;
  const toast = document.querySelector<HTMLElement>(".toast")!;
  const form = document.querySelector<HTMLFormElement>("#inquiry")!;
  let timer: number | undefined;

  theme.setAttribute("aria-pressed", String(root.dataset.theme === "light"));
  theme.addEventListener("click", () => {
    const light = root.dataset.theme !== "light";
    root.dataset.theme = light ? "light" : "dark";
    theme.setAttribute("aria-pressed", String(light));
    try { localStorage.setItem("theme", root.dataset.theme); } catch { /* Private browsing */ }
  }, { signal });

  function showMenu(open: boolean) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    if (open) nav.querySelector("a")?.focus();
  }

  menu.addEventListener("click", () => showMenu(!nav.classList.contains("open")), { signal });
  document.addEventListener("click", event => {
    if (!menu.contains(event.target as Node)) showMenu(false);
  }, { signal });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      showMenu(false);
      menu.focus();
    }
  }, { signal });
  document.addEventListener("focusin", event => {
    if (!(event.target as Element).closest("header")) showMenu(false);
  }, { signal });

  document.querySelectorAll<HTMLButtonElement>(".study-link").forEach(trigger => {
    const dialog = document.getElementById(trigger.getAttribute("aria-controls")!) as HTMLDialogElement;
    trigger.addEventListener("click", () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    }, { signal });
    dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { signal });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    }, { signal });
  });

  const copy = document.querySelector<HTMLButtonElement>(".copy")!;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = "Email copied";
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(copy);
      toast.textContent = "Copy the selected email address manually.";
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { toast.textContent = ""; }, 3200);
  }, { signal });

  const message = form.querySelector("textarea")!;
  message.addEventListener("input", () => message.setCustomValidity(""), { signal });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity("Enter a message.");
      message.reportValidity();
      return;
    }
    const fields = new FormData(form);
    const subject = encodeURIComponent(String(fields.get("inquiry")) + " — " + fields.get("name"));
    const body = encodeURIComponent(message.value.trim() + "\n\n" + fields.get("name") + "\n" + fields.get("email"));
    form.querySelector(".form-feedback")!.textContent =
      "Send the draft from your email app. If it didn’t open, email " + email + " directly.";
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }, { signal });

  return () => {
    controller.abort();
    window.clearTimeout(timer);
  };
}
