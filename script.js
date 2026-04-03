// Controle do menu móvel (menu toggle)
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.classList.replace("bx-menu", "bx-x");
  } else {
    icon.classList.replace("bx-x", "bx-menu");
  }
});

// Scroll suave para links internos (âncoras)
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const id = a.getAttribute("href");
    const targetElement = document.querySelector(id);
    if (!targetElement) return;
    window.scrollTo({
      top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80, // Ajuste para altura do header fixo
      behavior: "smooth",
    });
    navLinks?.classList.remove("active");
    // Trocar o ícone de menu para o padrão ao fechar o menu
    const icon = menuToggle.querySelector("i");
    icon.classList.replace("bx-x", "bx-menu");
  });
});
