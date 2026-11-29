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

// Keep the floating WhatsApp contact visible even if the main stylesheet is cached or lacks its styles.
let whatsappButton = document.querySelector(".whatsapp-button");
if (!whatsappButton) {
  whatsappButton = document.createElement("a");
  whatsappButton.className = "whatsapp-button";
  whatsappButton.href = "https://wa.me/573147659836?text=Hola%20Cervo%20Sport,%20quiero%20conocer%20m%C3%A1s%20sobre%20la%20alianza.";
  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener noreferrer";
  whatsappButton.setAttribute("aria-label", "Chatear con Cervo Sport por WhatsApp");
  whatsappButton.textContent = "WhatsApp";
  document.body.append(whatsappButton);
}

Object.assign(whatsappButton.style, {
  position: "fixed",
  right: "24px",
  bottom: "24px",
  zIndex: "1000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  minHeight: "52px",
  padding: "12px 20px",
  borderRadius: "999px",
  background: "#25d366",
  color: "#fff",
  fontFamily: '"DM Sans", sans-serif',
  fontSize: "14px",
  fontWeight: "700",
  textDecoration: "none",
  boxShadow: "0 6px 24px rgba(0, 0, 0, .35)",
  visibility: "visible",
  opacity: "1"
});

const whatsappIcon = whatsappButton.querySelector("svg");
if (whatsappIcon) {
  whatsappIcon.style.width = "22px";
  whatsappIcon.style.height = "22px";
  whatsappIcon.style.flexShrink = "0";
}
