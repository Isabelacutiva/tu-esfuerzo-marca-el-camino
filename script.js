const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");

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

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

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

// Keep WhatsApp visible beside Instagram and Facebook in the footer.
const whatsappLink = document.querySelector(".whatsapp-button");
const socialLinks = document.querySelector(".social-links");

if (whatsappLink && socialLinks) {
  whatsappLink.classList.remove("whatsapp-button");
  whatsappLink.classList.add("whatsapp-social-link");
  whatsappLink.style.cssText = "display:inline-flex!important;visibility:visible!important;opacity:1!important;position:static!important;align-items:center;justify-content:center;min-height:40px;padding:8px 14px;border:1px solid rgba(255,255,255,.35);border-radius:999px;background:#25d366;color:#11140f;font-weight:700;font-size:12px;line-height:1.2;white-space:nowrap";
  whatsappLink.textContent = "WhatsApp";
  whatsappLink.setAttribute("aria-label", "WhatsApp de Cervo Sport");
  socialLinks.appendChild(whatsappLink);
}
