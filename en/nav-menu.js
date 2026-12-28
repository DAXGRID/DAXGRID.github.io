// Burger menu for the navigation on phones.
// Without JavaScript the menu button stays hidden and the links are shown in the nav as usual.
(() => {
  const nav = document.querySelector(".nav-section");
  const button = nav && nav.querySelector(".nav-section-menu-button");
  if (!button) {
    return;
  }

  nav.classList.add("nav-section--js");

  const isOpen = () => button.getAttribute("aria-expanded") === "true";

  const setOpen = (open) => {
    nav.classList.toggle("nav-section--open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () => setOpen(!isOpen()));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // Tapping outside the nav closes the menu.
  document.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target)) {
      setOpen(false);
    }
  });

  // Don't leave it open when the screen grows past the phone layout, e.g. rotating a tablet.
  window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
})();
