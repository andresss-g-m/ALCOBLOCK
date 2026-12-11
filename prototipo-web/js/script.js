
/* Inicialización general */

document.addEventListener("DOMContentLoaded", () => {
    initializeNavigation();
    initializeLanguage();
    initializeNavbar();
    initializeContactModal();
});


/* Elementos principales */

const dropdowns = document.querySelectorAll(".dropdown");

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

const languageOptions = document.querySelectorAll(".language-option");
const currentLanguage = document.getElementById("currentLanguage");
const languageButton = document.getElementById("languageButton");
const languageDropdown = document.getElementById("languageDropdownContainer");


/* Funciones de dropdown */

function closeDropdowns() {
    dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("active");

        const button = dropdown.querySelector(".dropdown-toggle");

        if (button) {
            button.setAttribute("aria-expanded", "false");
        }
    });
}

function initializeNavigation() {
    dropdowns.forEach((dropdown) => {
        const button = dropdown.querySelector(".dropdown-toggle");

        if (!button) return;

        button.addEventListener("click", (event) => {
            event.stopPropagation();

            const isActive = dropdown.classList.contains("active");

            closeDropdowns();

            if (!isActive) {
                dropdown.classList.add("active");
                button.setAttribute("aria-expanded", "true");
            }
        });
    });

    if (languageButton && languageDropdown) {
        languageButton.addEventListener("click", (event) => {
            event.stopPropagation();

            const isActive = languageDropdown.classList.contains("active");

            closeDropdowns();

            languageDropdown.classList.toggle("active", !isActive);
            languageButton.setAttribute("aria-expanded", String(!isActive));
        });
    }

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".dropdown")) {
            closeDropdowns();
        }

        if (
            languageDropdown &&
            !event.target.closest("#languageDropdownContainer") &&
            !event.target.closest("#languageButton")
        ) {
            languageDropdown.classList.remove("active");

            if (languageButton) {
                languageButton.setAttribute("aria-expanded", "false");
            }
        }
    });

    initializeMobileMenu();
}


/* Menú móvil */

function closeMobileMenu() {
    if (!hamburger || !navMenu) return;

    navMenu.classList.remove("mobile-open");
    hamburger.classList.remove("active");

    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Abrir menú");
}

function initializeMobileMenu() {
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener("click", (event) => {
        event.stopPropagation();

        const isOpen = navMenu.classList.contains("mobile-open");

        navMenu.classList.toggle("mobile-open", !isOpen);
        hamburger.classList.toggle("active", !isOpen);

        hamburger.setAttribute("aria-expanded", String(!isOpen));
        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Abrir menú" : "Cerrar menú"
        );
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            closeMobileMenu();
            closeDropdowns();
        });
    });

    document.addEventListener("click", (event) => {
        if (
            navMenu.classList.contains("mobile-open") &&
            !navMenu.contains(event.target) &&
            !hamburger.contains(event.target)
        ) {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMobileMenu();
        }
    });
}


/* Sistema de traducción */

function changeLanguage(language) {
    const selectedLanguage = String(language || "").toUpperCase();

    if (!["ES", "EN"].includes(selectedLanguage)) return;

    const languageKey = selectedLanguage.toLowerCase();

    document.querySelectorAll("[data-es][data-en]").forEach((element) => {
        const translation = element.dataset[languageKey];

        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    document.documentElement.lang = languageKey;

    if (currentLanguage) {
        currentLanguage.textContent = selectedLanguage;
    }

    languageOptions.forEach((option) => {
        const isSelected = option.dataset.lang === selectedLanguage;

        option.setAttribute("aria-pressed", String(isSelected));
    });

    if (languageDropdown) {
        languageDropdown.classList.remove("active");
    }

    if (languageButton) {
        languageButton.setAttribute("aria-expanded", "false");
    }

    try {
        localStorage.setItem("alcoblock-language", selectedLanguage);
    } catch (error) {
        console.warn("No fue posible guardar el idioma.", error);
    }
}

function initializeLanguage() {
    let savedLanguage = "ES";

    try {
        const storedLanguage = localStorage.getItem("alcoblock-language");

        if (storedLanguage === "ES" || storedLanguage === "EN") {
            savedLanguage = storedLanguage;
        }
    } catch (error) {
        console.warn("No fue posible recuperar el idioma.", error);
    }

    changeLanguage(savedLanguage);

    languageOptions.forEach((option) => {
        option.addEventListener("click", (event) => {
            event.stopPropagation();
            changeLanguage(option.dataset.lang);
        });
    });
}


/* Navbar dinámico */

function initializeNavbar() {
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    const mobileScreen = window.matchMedia("(max-width: 850px)");

    let lastScroll = window.scrollY;

    function showNavbar() {
        navbar.classList.remove("navbar-hidden");
        navbar.classList.add("navbar-visible");
    }

    function hideNavbar() {
        navbar.classList.remove("navbar-visible");
        navbar.classList.add("navbar-hidden");
    }

    function handleScroll() {
        if (mobileScreen.matches) {
            showNavbar();
            lastScroll = window.scrollY;
            return;
        }

        const currentScroll = window.scrollY;

        if (currentScroll <= 80) {
            showNavbar();
            lastScroll = currentScroll;
            return;
        }

        if (currentScroll < lastScroll) {
            showNavbar();
        } else if (currentScroll > lastScroll) {
            hideNavbar();
        }

        lastScroll = currentScroll;
    }

    function handleMouseMove(event) {
        if (!mobileScreen.matches && event.clientY <= 20) {
            showNavbar();
        }
    }

    function handleScreenChange() {
        lastScroll = window.scrollY;

        if (mobileScreen.matches) {
            showNavbar();
        }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    document.addEventListener("mousemove", handleMouseMove);

    navbar.addEventListener("mouseenter", showNavbar);

    mobileScreen.addEventListener("change", handleScreenChange);

    showNavbar();
}


/* Modal de contacto */

function initializeContactModal() {
    const modal = document.getElementById("contactModal");
    const openButton = document.getElementById("openContactModal");
    const closeButton = document.getElementById("closeContactModal");
    const overlay = document.getElementById("closeContactOverlay");

    const form = document.getElementById("contactForm");
    const contactType = document.getElementById("contactType");
    const companyField = document.getElementById("companyField");
    const companyInput = document.getElementById("contactCompany");

    const submitButton = document.getElementById("contactSubmit");
    const statusMessage = document.getElementById("contactStatus");

    if (!modal || !openButton || !form) return;

    let previousFocus = null;
    let isSubmitting = false;

    const defaultButtonContent =
        'Enviar mensaje <span aria-hidden="true">→</span>';

    /* Abrir modal */

    function openModal() {
        previousFocus = document.activeElement;

        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        const focusTarget = contactType || closeButton;

        if (focusTarget) {
            focusTarget.focus();
        }
    }

    /* Cerrar modal */

    function closeModal() {
        if (isSubmitting) return;

        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    openButton.addEventListener("click", openModal);

    if (closeButton) {
        closeButton.addEventListener("click", closeModal);
    }

    if (overlay) {
        overlay.addEventListener("click", closeModal);
    }

    /* Cerrar con Escape */

    document.addEventListener("keydown", (event) => {
        const isModalOpen = modal.getAttribute("aria-hidden") === "false";

        if (event.key === "Escape" && isModalOpen) {
            closeModal();
        }
    });

    /* Mostrar campo de empresa */

    function updateCompanyField() {
        if (!contactType || !companyField || !companyInput) return;

        const isCompany = contactType.value === "Empresa";

        companyField.hidden = !isCompany;
        companyInput.required = isCompany;

        if (!isCompany) {
            companyInput.value = "";
        }
    }

    if (contactType) {
        contactType.addEventListener("change", updateCompanyField);
        updateCompanyField();
    }

    /* Actualizar estado del formulario */

    function updateStatus(message, type = "") {
        if (!statusMessage) return;

        statusMessage.textContent = message;
        statusMessage.className = "contact-form-status";

        if (type) {
            statusMessage.classList.add(type);
        }
    }

    /* Restaurar botón */

    function resetSubmitButton() {
        if (!submitButton) return;

        submitButton.disabled = false;
        submitButton.innerHTML = defaultButtonContent;
    }

    /* Enviar formulario */

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isSubmitting || !form.reportValidity()) return;

        if (!submitButton || !statusMessage) return;

        isSubmitting = true;

        submitButton.disabled = true;
        submitButton.textContent = "Enviando mensaje...";

        updateStatus();

        try {
            const formData = Object.fromEntries(
                new FormData(form).entries()
            );

            const response = await fetch(
                "https://formsubmit.co/ajax/k10262007g@gmail.com",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (
                !response.ok ||
                (result.success !== true && result.success !== "true")
            ) {
                throw new Error("No fue posible enviar el mensaje.");
            }

            updateStatus(
                "¡Mensaje enviado correctamente! Gracias por contactar a Alcoblock. Nos comunicaremos contigo pronto.",
                "success"
            );

            form.reset();
            updateCompanyField();

            submitButton.textContent = "Mensaje enviado ✓";

            window.setTimeout(() => {
                modal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";

                updateStatus();
                resetSubmitButton();

                isSubmitting = false;

                if (previousFocus && typeof previousFocus.focus === "function") {
                    previousFocus.focus();
                }
            }, 3000);

        } catch (error) {
            updateStatus(
                "No pudimos enviar tu mensaje. Verifica tu conexión e inténtalo nuevamente.",
                "error"
            );

            console.error("Error al enviar el formulario:", error);

            resetSubmitButton();
            isSubmitting = false;
        }
    });
}
