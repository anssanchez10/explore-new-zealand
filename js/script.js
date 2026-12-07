// Explore New Zealand - Fase 4: elementos dinámicos con JavaScript
document.addEventListener("DOMContentLoaded", () => {
    // 1. Menú desplegable: mouseover, mouseout y clic para facilitar uso móvil.
    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownButton = document.querySelector(".dropdown-toggle");

    if (dropdown && dropdownButton) {
        const closeMenu = () => {
            dropdown.classList.remove("is-open");
            dropdownButton.setAttribute("aria-expanded", "false");
        };
        dropdown.addEventListener("mouseover", () => {
            dropdown.classList.add("is-open");
            dropdownButton.setAttribute("aria-expanded", "true");
        });
        dropdown.addEventListener("mouseout", closeMenu);
        dropdownButton.addEventListener("click", () => {
            const isOpen = dropdown.classList.toggle("is-open");
            dropdownButton.setAttribute("aria-expanded", String(isOpen));
        });
        dropdown.querySelectorAll(".dropdown-menu a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    // 2. Mensaje personalizado según idioma y hora local del dispositivo.
    const welcome = document.getElementById("welcome-text");
    if (welcome) {
        const language = document.documentElement.lang.toLowerCase();
        const hour = new Date().getHours();
        const spanish = language.startsWith("es");

        let greeting;
        if (hour >= 5 && hour < 12) {
            greeting = spanish ? "¡Buenos días! Bienvenido a Explore New Zealand." : "Good morning! Welcome to Explore New Zealand.";
        } else if (hour >= 12 && hour < 19) {
            greeting = spanish ? "¡Buenas tardes! Bienvenido a Explore New Zealand." : "Good afternoon! Welcome to Explore New Zealand.";
        } else {
            greeting = spanish ? "¡Buenas noches! Bienvenido a Explore New Zealand." : "Good evening! Welcome to Explore New Zealand.";
        }
        welcome.textContent = greeting;
    }

    // 3. Slider automático y navegación manual.
    const slider = document.querySelector("[data-slider]");
    if (slider) {
        const image = slider.querySelector(".slider-image");
        const counter = slider.querySelector(".slider-counter");
        const previous = slider.querySelector(".slider-prev");
        const next = slider.querySelector(".slider-next");
        const spanish = document.documentElement.lang.toLowerCase().startsWith("es");
        const slides = [
            { src: "images/new-zealand-hero.png", alt: spanish ? "Paisaje natural de Nueva Zelanda" : "New Zealand natural landscape" },
            { src: "images/destinations.png", alt: spanish ? "Destinos naturales de Nueva Zelanda" : "Natural destinations in New Zealand" },
            { src: "images/adventure.png", alt: spanish ? "Experiencias de aventura en Nueva Zelanda" : "Adventure experiences in New Zealand" }
        ];
        let current = 0;

        const showSlide = (index) => {
            current = (index + slides.length) % slides.length;
            image.src = slides[current].src;
            image.alt = slides[current].alt;
            counter.textContent = `${current + 1} / ${slides.length}`;
        };

        previous.addEventListener("click", () => showSlide(current - 1));
        next.addEventListener("click", () => showSlide(current + 1));
        let timer = window.setInterval(() => showSlide(current + 1), 5000);

        // Pausa el cambio automático cuando el usuario interactúa con la galería.
        slider.addEventListener("mouseenter", () => window.clearInterval(timer));
        slider.addEventListener("mouseleave", () => {
            window.clearInterval(timer);
            timer = window.setInterval(() => showSlide(current + 1), 5000);
        });
        slider.addEventListener("focusin", () => window.clearInterval(timer));
        slider.addEventListener("focusout", () => {
            window.clearInterval(timer);
            timer = window.setInterval(() => showSlide(current + 1), 5000);
        });
    }
});
