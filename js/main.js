(() => {
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const form = document.getElementById("consult-form");
  const formStatus = document.getElementById("form-status");
  const chatLaunch = document.getElementById("chat-launch");
  const chatPanel = document.getElementById("chat-panel");
  const chatClose = document.getElementById("chat-close");
  const chatForm = document.getElementById("chat-form");
  const chatLog = document.getElementById("chat-log");
  const chatInput = document.getElementById("chat-input");

  function setNav(open) {
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  navToggle?.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setNav(false);
      setChat(false);
    }
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      localStorage.setItem("amzagency-studio-demo", JSON.stringify({ ...data, savedAt: Date.now() }));
    } catch (_) { /* ignore quota */ }
    formStatus.hidden = false;
    formStatus.textContent = "Saved in this browser only. Nothing was transmitted.";
    form.reset();
  });

  function addBubble(text, who) {
    const el = document.createElement("div");
    el.className = `bubble ${who}`;
    el.textContent = text;
    chatLog.appendChild(el);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function setChat(open) {
    chatPanel.hidden = !open;
    chatLaunch.setAttribute("aria-expanded", String(open));
    if (open && chatLog.childElementCount === 0) {
      addBubble("Hi — this is a demo desk. Nothing you type leaves this page.", "bot");
    }
    if (open) chatInput.focus();
  }

  chatLaunch?.addEventListener("click", () => setChat(chatPanel.hidden));
  chatClose?.addEventListener("click", () => setChat(false));

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;
    addBubble(msg, "user");
    chatInput.value = "";
    window.setTimeout(() => {
      addBubble("Noted locally. For a real consult, use the studio form — also demo-only on this page.", "bot");
    }, 350);
  });
})();
