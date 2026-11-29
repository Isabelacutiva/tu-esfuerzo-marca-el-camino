const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");

// Restore the decorative image layers expected by styles.css. These elements
// were missing from the HTML, so the existing background-image rules never ran.
[
  [".hero", "hero-image"],
  [".social", "social-photo"],
  [".closing", "closing-image"]
].forEach(([sectionSelector, layerClass]) => {
  const section = document.querySelector(sectionSelector);
  if (section && !section.querySelector(`.${layerClass}`)) {
    const imageLayer = document.createElement("div");
    imageLayer.className = layerClass;
    imageLayer.setAttribute("aria-hidden", "true");
    section.prepend(imageLayer);
  }
});

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      menu.classList.remove("open");
      document.body.classList.remove("menu-open");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("error");

    if (!form.reportValidity()) {
      status.classList.add("error");
      status.textContent = "Revisa los campos obligatorios y acepta la política de privacidad.";
      return;
    }

    status.textContent = "El formulario está listo visualmente, pero aún requiere configurar un endpoint real (por ejemplo, Formspree, Google Sheets o un backend) para recibir las respuestas.";
  });
}

// Ensure WhatsApp is visibly rendered in section 09 beside Instagram and Facebook.
const closingSocials = document.querySelector(".closing .closing-social");
if (closingSocials) {
  let closingWhatsApp = closingSocials.querySelector('a[href^="https://wa.me/"]');
  if (!closingWhatsApp) {
    closingWhatsApp = document.createElement("a");
    closingWhatsApp.href = "https://wa.me/573147659836?text=Hola%20Cervo%20Sport,%20quiero%20conocer%20m%C3%A1s%20sobre%20la%20alianza.";
    closingWhatsApp.target = "_blank";
    closingWhatsApp.rel = "noopener noreferrer";
    closingWhatsApp.textContent = "WhatsApp";
    closingWhatsApp.setAttribute("aria-label", "Contactar a Cervo Sport por WhatsApp");
    closingSocials.appendChild(closingWhatsApp);
  }
  closingWhatsApp.classList.add("closing-whatsapp");
  Object.assign(closingWhatsApp.style, {
    display: "inline-flex",
    visibility: "visible",
    opacity: "1",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "44px",
    padding: "12px 14px",
    border: "1px solid rgba(255,255,255,.35)",
    background: "transparent",
    color: "#fbfaf5",
    fontFamily: '"DM Sans", sans-serif',
    fontSize: "11px",
    fontWeight: "800",
    letterSpacing: ".06em",
    lineHeight: "1.2",
    textTransform: "uppercase",
    whiteSpace: "nowrap"
  });
}

// Keep the footer WhatsApp link visible next to the footer Instagram and Facebook links.
const footerSocials = document.querySelector(".footer .social-links");
if (footerSocials) {
  let footerWhatsApp = footerSocials.querySelector('a[aria-label*="WhatsApp"], .whatsapp-social-link');
  if (!footerWhatsApp) {
    footerWhatsApp = document.createElement("a");
    footerWhatsApp.href = "https://wa.me/573147659836?text=Hola%20Cervo%20Sport,%20quiero%20conocer%20m%C3%A1s%20sobre%20la%20alianza.";
    footerWhatsApp.target = "_blank";
    footerWhatsApp.rel = "noopener noreferrer";
    footerWhatsApp.textContent = "WhatsApp";
    footerWhatsApp.setAttribute("aria-label", "WhatsApp de Cervo Sport");
    footerSocials.appendChild(footerWhatsApp);
  }
  footerWhatsApp.classList.add("whatsapp-social-link");
  Object.assign(footerWhatsApp.style, {
    display: "inline-flex",
    visibility: "visible",
    opacity: "1",
    position: "static",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "40px",
    padding: "8px 14px",
    border: "1px solid rgba(255,255,255,.35)",
    borderRadius: "999px",
    background: "#25d366",
    color: "#11140f",
    fontWeight: "700",
    fontSize: "12px",
    lineHeight: "1.2",
    whiteSpace: "nowrap"
  });
}
