document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navlinks");

    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navlinks");

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);

    let ticking = false;
    const updateBar = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? window.scrollY / max : 0;
        bar.style.transform = `scaleX(${pct})`;
        ticking = false;
    };
    window.addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(updateBar); ticking = true; }
    }, { passive: true });
    updateBar();

    const groups = [
        ".info-boxes > div",
        ".skills-container > .skill",
        ".projects-container > .project-card",
        ".interests-container > .interests",
        "#achievements .achievements"
    ];

    document.querySelectorAll(".section").forEach(section => {
        
        section.querySelectorAll(".small-title, h1, .content > p").forEach((el, i) => {
            el.classList.add("reveal");
            el.style.setProperty("--d", `${i * 0.12}s`);
        });
        
        groups.forEach(sel => {
            section.querySelectorAll(sel).forEach((el, i) => {
                el.classList.add("reveal");
                el.style.setProperty("--d", `${0.35 + i * 0.12}s`);
            });
        });
    });

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("visible"));
    }

    /* --- 3. Highlight the nav link of the section on screen --- */
    if ("IntersectionObserver" in window) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navAnchors.forEach(a => {
                        a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`);
                    });
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        sections.forEach(s => spy.observe(s));
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("open", navLinks.classList.contains("active"));
        });
        navAnchors.forEach(a => a.addEventListener("click", () => {
            navLinks.classList.remove("active");
            navToggle.classList.remove("open");
        }));
    }
});
