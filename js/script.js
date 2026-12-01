// Portfolio navigation, scroll highlighting, and contact form behavior.
document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.querySelector("#menu-icon");
    const navbar = document.querySelector(".navbar");
    const header = document.querySelector(".header");
    const navLinks = document.querySelectorAll(".navbar a");
    const sections = document.querySelectorAll("section[id]");

    if (menuIcon && navbar) {
        menuIcon.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("show");
            menuIcon.classList.toggle("bx-x", isOpen);
            menuIcon.setAttribute("aria-expanded", String(isOpen));
            menuIcon.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navbar.classList.remove("show");
                menuIcon.classList.remove("bx-x");
                menuIcon.setAttribute("aria-expanded", "false");
                menuIcon.setAttribute("aria-label", "Open navigation menu");
            });
        });
    }

    const updatePageState = () => {
        const scrollPosition = window.scrollY + 140;

        if (header) {
            header.classList.toggle("sticky", window.scrollY > 20);
        }

        let currentSection = "";
        sections.forEach((section) => {
            if (
                scrollPosition >= section.offsetTop &&
                scrollPosition < section.offsetTop + section.offsetHeight
            ) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            const target = link.getAttribute("href");
            link.classList.toggle("active", target === `#${currentSection}`);
        });
    };

    window.addEventListener("scroll", updatePageState, { passive: true });
    updatePageState();

    // This static portfolio has no backend endpoint. Prepare an email instead
    // of silently submitting the form to "#".
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const formData = new FormData(contactForm);
            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const phone = String(formData.get("phone") || "").trim();
            const subject = String(formData.get("subject") || "Portfolio enquiry").trim();
            const message = String(formData.get("message") || "").trim();

            const body = [
                `Name: ${name}`,
                `Email: ${email}`,
                `Phone: ${phone || "Not provided"}`,
                "",
                message
            ].join("\n");

            const mailto = `mailto:2300033575cseh@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
        });
    }
});
