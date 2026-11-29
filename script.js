const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");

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

// Ensure WhatsApp is present and visible alongside Instagram and Facebook in the footer.
const footerSocials = document.querySelector(".footer .social-links");
if (footerSocials) {
  let whatsappLink = footerSocials.querySelector('a[aria-label*="WhatsApp"], .whatsapp-social-link');
  if (!whatsappLink) {
    whatsappLink = document.querySelector(".whatsapp-button");
  }
  if (!whatsappLink) {
    whatsappLink = document.createElement("a");
    whatsappLink.href = "https://wa.me/573147659836?text=Hola%20Cervo%20Sport,%20quiero%20conocer%20m%C3%A1s%20sobre%20la%20alianza.";
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
  }

  whatsappLink.className = "whatsapp-social-link";
  whatsappLink.setAttribute("aria-label", "Contactar a Cervo Sport por WhatsApp");
  whatsappLink.textContent = "WhatsApp";
  Object.assign(whatsappLink.style, {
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
  footerSocials.appendChild(whatsappLink);
}
