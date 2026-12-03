// This file controls page behavior.
// It is run after the HTML page has finished loading.

document.addEventListener("DOMContentLoaded", function () {

    // PART 1: MOBILE NAVIGATION MENU
    // Find every menu button on the page and set up its behavior.
    document.querySelectorAll(".menu-toggle").forEach(function (button) {
        // The button and the menu are inside the same navigation container.
        const menu = button.parentElement.querySelector("ul");

        // CloseMenu is a reusable function. A function is a named group of actions.
        function closeMenu() {
            // aria-expanded tells screen readers and CSS whether the menu is open.
            button.setAttribute("aria-expanded", "false");
            button.setAttribute("aria-label", "Open navigation menu");
            // Remove the CSS class that makes the menu visible.
            menu.classList.remove("is-open");
        }

        // This action runs when the menu button is clicked.
        button.addEventListener("click", function () {
            // Read the current state, then reverse it.
            const isOpen = button.getAttribute("aria-expanded") !== "true";
            button.setAttribute("aria-expanded", String(isOpen));
            button.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            menu.classList.toggle("is-open", isOpen);
        });

        // Clicking any navigation link closes the mobile menu.
        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        // Clicking outside the menu and button closes the menu.
        document.addEventListener("click", function (event) {
            if (
                button.getAttribute("aria-expanded") === "true" &&
                !button.parentElement.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Pressing Escape closes the menu and returns focus to the button.
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
                closeMenu();
                button.focus();
            }
        });

        // On a desktop-sized screen, the menu is always shown, so no open state is needed.
        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    });

    // PART 2: SCROLL-IN PAGE ANIMATIONS
    // Select all elements that should fade and move into view when they appear.
    const elements = document.querySelectorAll(
        ".psychic > *, .about-content, .about-card, .footer-container > *, .footer-bottom, " +
        ".service-hero > *, .section-heading, .service-card, .process-copy > *, .process-steps li, " +
        ".contact-banner > *, .site-footer > *"
    );

    // Stop safely if the browser does not support IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
        return;
    }

    // IntersectionObserver watches whether an element is visible in the viewport.
    // The viewport is the part of the page currently visible in the browser window.
    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // is-visible activates the matching CSS animation styles.
                entry.target.classList.add("is-visible");
                // Stop watching this element after it has appeared once.
                observer.unobserve(entry.target);
            }
        });
    }, {
        // The element must be 15 percent visible before the animation starts.
        threshold: 0.15
    });

    // Add the reveal class and begin watching each selected element.
    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });
});


