document.documentElement.classList.add("js");

// Toutes les pages sont à la racine du projet : les liens sont relatifs
// (le site fonctionne en double-clic, sur un serveur local ou sur GitHub Pages).
const base = "";
const pages = [
  { id: "accueil", label: "Accueil", file: "index.html" },
  { id: "a-propos", label: "À propos", file: "a-propos.html" },
  { id: "formation", label: "Formation", file: "formation.html" },
  { id: "competences", label: "Compétences", file: "competences.html" },
  { id: "projets", label: "Projets", file: "projets.html" },
  { id: "langues", label: "Langues", file: "langues.html" },
];

const currentPage = document.body.dataset.page || "accueil";
const pageUrl = (file) => `${base}${file}`;
const activeAttribute = (id) => currentPage === id ? ' aria-current="page"' : "";

const menuIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const closeIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

const headerTarget = document.getElementById("site-header");
if (headerTarget) {
  const desktopLinks = pages.map((page) => `<a class="nav-link" href="${pageUrl(page.file)}"${activeAttribute(page.id)}>${page.label}</a>`).join("");
  const mobileLinks = pages.map((page, index) => `<a class="nav-link" href="${pageUrl(page.file)}"${activeAttribute(page.id)}><span>${page.label}</span><span class="nav-number">${String(index + 1).padStart(2, "0")}</span></a>`).join("");

  headerTarget.innerHTML = `
    <a class="skip-link" href="#contenu">Aller au contenu</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${pageUrl("index.html")}" aria-label="Ines Baldi — Accueil">
          <span class="brand-mark">IB</span>
          <span><span class="brand-name">Ines Baldi</span><span class="brand-role">Informatique de gestion</span></span>
        </a>
        <nav class="desktop-nav" aria-label="Navigation principale">
          ${desktopLinks}
          <a class="button button--primary button--small" href="${pageUrl("contact.html")}"${activeAttribute("contact")}>Contact</a>
        </nav>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-navigation" aria-label="Ouvrir le menu">${menuIcon}</button>
      </div>
      <nav class="mobile-nav" id="mobile-navigation" aria-label="Navigation mobile" hidden>
        <div class="mobile-nav-inner">${mobileLinks}<a class="button button--primary" href="${pageUrl("contact.html")}">Me contacter</a></div>
      </nav>
    </header>`;

  const menuButton = headerTarget.querySelector(".menu-toggle");
  const mobileNavigation = headerTarget.querySelector(".mobile-nav");
  const closeMenu = () => {
    mobileNavigation.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    menuButton.innerHTML = menuIcon;
  };

  menuButton.addEventListener("click", () => {
    const willOpen = mobileNavigation.hidden;
    mobileNavigation.hidden = !willOpen;
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute("aria-label", willOpen ? "Fermer le menu" : "Ouvrir le menu");
    menuButton.innerHTML = willOpen ? closeIcon : menuIcon;
  });
  mobileNavigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMenu(); });
}

const footerTarget = document.getElementById("site-footer");
if (footerTarget) {
  const footerLinks = pages.map((page) => `<a href="${pageUrl(page.file)}">${page.label}</a>`).join("");
  footerTarget.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="brand footer-brand" href="${pageUrl("index.html")}"><span class="brand-mark">IB</span><span class="brand-name">Ines Baldi</span></a>
          <p class="footer-description">Portfolio personnel d’étudiante en Licence en Informatique de Gestion à l’ESSECT de Tunis.</p>
        </div>
        <nav class="footer-nav" aria-label="Navigation de pied de page">${footerLinks}<a href="${pageUrl("contact.html")}">Contact</a></nav>
      </div>
      <div class="container footer-bottom"><span>Ines Baldi · Portfolio</span><span>ESSECT · Tunis</span></div>
    </footer>`;
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.dataset.visible = "true";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => { item.dataset.visible = "true"; });
}

// Portrait : si l'image est absente, afficher un monogramme au lieu d'une image cassée.
const portraitImage = document.querySelector(".portrait-frame img");
if (portraitImage) {
  const showPlaceholder = () => portraitImage.closest(".portrait-frame").classList.add("is-placeholder");
  if (portraitImage.complete && portraitImage.naturalWidth === 0) showPlaceholder();
  portraitImage.addEventListener("error", showPlaceholder);
}
