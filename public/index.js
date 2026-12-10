(function () {
  const root = document.documentElement;
  root.classList.add("js");

  // --- Mobile menu ---
  const menuButton = document.getElementById("menu-button");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };
  menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // --- Light / dark theme ---
  document.getElementById("theme-button").addEventListener("click", () => {
    const current =
      root.dataset.theme ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });

  // --- Test runner animation (on load and on "Send") ---
  const runner = document.getElementById("runner");
  const steps = runner.querySelectorAll(".status, .checks li, .summary");
  steps.forEach((el, i) => el.style.setProperty("--delay", `${0.2 + i * 0.22}s`));
  const run = () => {
    runner.classList.remove("running");
    void runner.offsetWidth; // restart the animation
    runner.classList.add("running");
  };
  document.getElementById("run-button").addEventListener("click", run);
  run();

  // --- Highlight the current section in the navigation ---
  const links = [...nav.querySelectorAll("a")];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main > section").forEach((s) => observer.observe(s));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
