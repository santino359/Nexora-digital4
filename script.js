
document.addEventListener("DOMContentLoaded", () => {

  // Año automático
  const year = document.getElementById("anio");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");

      const expanded = nav.classList.contains("active");

      menuToggle.setAttribute("aria-expanded", expanded);
      menuToggle.textContent = expanded ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Animación de aparición al desplazarse
  const elements = document.querySelectorAll(
    ".service-card, .benefit, .about-box, .contact-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  console.log("Nexora Digital cargado correctamente.");
});
