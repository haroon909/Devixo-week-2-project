const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("devixo-theme");
if (savedTheme === "dark") document.body.classList.add("dark");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("devixo-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}

const scrollTop = document.querySelector(".scroll-top");
if (scrollTop) {
  window.addEventListener("scroll", () => scrollTop.classList.toggle("visible", window.scrollY > 500));
  scrollTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

const counters = document.querySelectorAll(".counter");
if (counters.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 50));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        counter.textContent = current;
        if (current === target) clearInterval(timer);
      }, 25);
      observer.unobserve(counter);
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => observer.observe(counter));
}

document.querySelectorAll(".faq-item").forEach(item => {
  item.querySelector(".faq-question").addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(other => other.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});

const slider = document.querySelector(".slider");
if (slider) {
  const slides = [...slider.querySelectorAll(".slide")];
  let slideIndex = 0;
  const showSlide = index => {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
  };
  slider.querySelector(".next-slide").addEventListener("click", () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  });
  slider.querySelector(".prev-slide").addEventListener("click", () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
  });
  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }, 5000);
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project").forEach(project => {
      project.classList.toggle("hidden", filter !== "all" && project.dataset.category !== filter);
    });
  });
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    contactForm.querySelectorAll("[required]").forEach(field => {
      const error = field.parentElement.querySelector(".form-error");
      let message = "";
      if (!field.value.trim()) message = "This field is required.";
      else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) message = "Enter a valid email address.";
      if (error) error.textContent = message;
      if (message) valid = false;
    });
    const success = contactForm.querySelector(".form-success");
    if (valid) {
      success.style.display = "block";
      contactForm.reset();
      setTimeout(() => success.style.display = "none", 5000);
    }
  });
}
