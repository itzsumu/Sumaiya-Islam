
/* =========================
   AOS ANIMATION
========================= */

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800,
        once: true,
        offset: 80
    });
}


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme") || "light";

body.setAttribute("data-theme", savedTheme);

function updateThemeButton() {
    if (!themeToggle) return;

    const currentTheme = body.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.textContent = "☀️ Light";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌙 Dark";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

if (themeToggle) {
    updateThemeButton();

    themeToggle.addEventListener("click", () => {
        const currentTheme = body.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        body.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton();
    });
}


/* =========================
   REUSABLE CAROUSEL FUNCTION
========================= */

function createCarousel(options) {
    const track = document.getElementById(options.trackId);
    const prevButton = document.getElementById(options.prevId);
    const nextButton = document.getElementById(options.nextId);
    const dotsContainer = document.getElementById(options.dotsId);
    const carousel = document.querySelector(options.carouselSelector);

    // Skip if this carousel does not exist on the current page
    if (!track || !prevButton || !nextButton || !dotsContainer) {
        return;
    }

    const slides = Array.from(track.children);

    if (slides.length === 0) return;

    let currentIndex = 0;
    let maxIndex = 0;
    let autoSlide = null;
    let resizeTimer = null;

    function getVisibleCount() {
        return options.getVisibleCount();
    }

    function calculateMaxIndex() {
        return Math.max(0, slides.length - getVisibleCount());
    }

    function showSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));

        const firstSlide = slides[0];
        const currentSlide = slides[currentIndex];

        const distance = currentSlide.offsetLeft - firstSlide.offsetLeft;

        track.style.transform = `translateX(-${distance}px)`;

        const dots = dotsContainer.querySelectorAll("button");

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function createDots() {
        dotsContainer.innerHTML = "";

        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = options.dotClass;
            dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

            dot.addEventListener("click", () => {
                showSlide(i);
                restartAutoSlide();
            });

            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        maxIndex = calculateMaxIndex();
        currentIndex = Math.min(currentIndex, maxIndex);

        createDots();

        const showControls = maxIndex > 0;

        prevButton.hidden = !showControls;
        nextButton.hidden = !showControls;
        dotsContainer.hidden = !showControls;

        showSlide(currentIndex);
    }

    function nextSlide() {
        showSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
    }

    function startAutoSlide() {
        clearInterval(autoSlide);

        if (maxIndex > 0) {
            autoSlide = setInterval(nextSlide, options.interval);
        }
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    function restartAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }

    nextButton.addEventListener("click", () => {
        nextSlide();
        restartAutoSlide();
    });

    prevButton.addEventListener("click", () => {
        previousSlide();
        restartAutoSlide();
    });

    if (carousel) {
        carousel.addEventListener("mouseenter", stopAutoSlide);
        carousel.addEventListener("mouseleave", startAutoSlide);
    }

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            updateCarousel();
            restartAutoSlide();
        }, 200);
    });

    updateCarousel();
    startAutoSlide();
}


/* =========================
   PROJECTS CAROUSEL
========================= */

createCarousel({
    trackId: "projectsTrack",
    prevId: "prevProject",
    nextId: "nextProject",
    dotsId: "projectDots",
    dotClass: "project-dot",
    carouselSelector: ".project-carousel",
    interval: 4500,

    getVisibleCount: function () {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        return 3;
    }
});


/* =========================
   CERTIFICATES CAROUSEL
========================= */

createCarousel({
    trackId: "certificateTrack",
    prevId: "prevCertificate",
    nextId: "nextCertificate",
    dotsId: "certificateDots",
    dotClass: "certificate-dot",
    carouselSelector: ".certificate-carousel",
    interval: 3500,

    getVisibleCount: function () {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 768) return 2;
        return 3;
    }
});


/* =========================
   NAVBAR LOGO ON SCROLL
========================= */

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}


/* =========================
   MOBILE HAMBURGER MENU
========================= */

const hamburgerButton = document.getElementById("hamburger");
const navMenuElement = document.getElementById("navMenu");

if (navbar && hamburgerButton && navMenuElement) {

    function closeMenu() {
        navbar.classList.remove("menu-open");

        hamburgerButton.setAttribute("aria-expanded", "false");
        hamburgerButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    hamburgerButton.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("menu-open");

        hamburgerButton.setAttribute("aria-expanded", isOpen);
        hamburgerButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after selecting a link
    navMenuElement.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu with Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close menu when returning to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}


/* =========================
   HOMEPAGE TYPING LINE
========================= */

const typingRole = document.getElementById("typingRole");

if (typingRole) {
    const roles = [
        "Frontend Developer",
        "Responsive Web Developer",
        "Building with React and Next.js"
    ];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = true;

        const tick = () => {
            const role = roles[roleIndex];
            charIndex += deleting ? -1 : 1;
            typingRole.textContent = role.slice(0, Math.max(0, charIndex));

            let delay = deleting ? 42 : 72;
            if (!deleting && charIndex === role.length) {
                deleting = true;
                delay = 1700;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 320;
            }
            window.setTimeout(tick, delay);
        };

        window.setTimeout(tick, 1700);
    }
}


/* =========================
   HOMEPAGE ICON NAV ACTIVE STATE
========================= */

const layoutNavLinks = document.querySelectorAll(".card-nav a, .mobile-dock a");
const layoutSections = ["home", "about", "skills", "projects", "education", "languages", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

if (layoutNavLinks.length && layoutSections.length && "IntersectionObserver" in window) {
    const setActiveSection = id => {
        layoutNavLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const sectionObserver = new IntersectionObserver(entries => {
        const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.15, 0.4] });

    layoutSections.forEach(section => sectionObserver.observe(section));
}


/* =========================
   AUTO-SCROLLING STRIPS
   Featured Projects and Certificates move smoothly leftwards
   and loop, like the original carousels. The track items are
   duplicated once for a seamless loop; duplicates are hidden
   from assistive tech and not tabbable. Hover, touch and
   focus pause the movement (see layout.css). With reduced
   motion nothing is duplicated and the static layout stays.
========================= */

(function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const strips = [
        { carousel: ".project-carousel", track: ".project-grid" },
        { carousel: ".certificate-carousel", track: ".certificate-track" }
    ];

    strips.forEach(({ carousel, track }) => {
        const carouselEl = document.querySelector(carousel);
        const trackEl = carouselEl && carouselEl.querySelector(track);
        if (!carouselEl || !trackEl || !trackEl.children.length) return;

        Array.from(trackEl.children).forEach(item => {
            const clone = item.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            clone.querySelectorAll("a, button").forEach(el => el.setAttribute("tabindex", "-1"));
            clone.querySelectorAll("img").forEach(img => img.setAttribute("alt", ""));
            trackEl.appendChild(clone);
        });

        carouselEl.classList.add("auto-scroll");

        // Touch press pauses; releasing resumes.
        carouselEl.addEventListener("pointerdown", () => carouselEl.classList.add("is-paused"));
        ["pointerup", "pointercancel", "pointerleave"].forEach(eventName =>
            carouselEl.addEventListener(eventName, () => carouselEl.classList.remove("is-paused"))
        );
    });
})();

/* =========================
   NAV HANDOVER AFTER HERO
   Top navbar stays for the home/hero part only. Once the hero
   has scrolled past, body.past-hero hides the top navbar and
   (on mobile) reveals the bottom dock; the side icon nav lives
   in the About-onwards cards. Handles direct loads at an
   anchor such as #projects, resize and hash changes.
========================= */

(function () {
    const hero = document.getElementById("home");
    if (!hero || !document.body.classList.contains("home-layout")) return;

    const updateNavHandover = () => {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        const pastHero = window.scrollY + 90 >= heroBottom;
        document.body.classList.toggle("past-hero", pastHero);
        if (pastHero && navbar && navbar.classList.contains("menu-open")) {
            navbar.classList.remove("menu-open");
            if (hamburgerButton) {
                hamburgerButton.setAttribute("aria-expanded", "false");
                hamburgerButton.setAttribute("aria-label", "Open navigation menu");
            }
        }
    };

    window.addEventListener("scroll", updateNavHandover, { passive: true });
    window.addEventListener("resize", updateNavHandover);
    window.addEventListener("hashchange", () => window.setTimeout(updateNavHandover, 60));
    window.addEventListener("load", updateNavHandover);
    updateNavHandover();
})();
