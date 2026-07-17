/* ================================================
   BLUE BEACH CLUB — main.js
   Premium Interactions & Animations
   Inspired by Nikki Beach, Scorpios Mykonos
================================================ */
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // ===== 1. Luxury Particle System =====
    const canvas = document.getElementById("particles");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let W, H, particles = [];
        const resize = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * W;
                this.y = H + Math.random() * 100;
                this.size = Math.random() * 2 + 0.3;
                this.speedY = -(Math.random() * 0.5 + 0.15);
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.life = Math.random() * 0.6 + 0.1;
                const t = Math.random();
                if (t < 0.45) this.color = `rgba(63,186,194,${this.life})`;
                else if (t < 0.7) this.color = `rgba(43,108,176,${this.life})`;
                else if (t < 0.9) this.color = `rgba(212,175,55,${this.life * 0.7})`;
                else this.color = `rgba(255,255,255,${this.life * 0.5})`;
            }
            update() {
                this.y += this.speedY; this.x += this.speedX;
                if (this.y < -10) this.reset();
            }
            draw() {
                ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color; ctx.fill();
            }
        }
        for (let i = 0; i < 140; i++) particles.push(new Particle());
        const animP = () => { ctx.clearRect(0,0,W,H); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(animP); };
        animP();
    }

    // ===== 2. Preloader =====
    const preloader = document.getElementById("preloader");
    if (preloader) {
        gsap.to(preloader, {
            opacity: 0, y: "-100%", duration: 1.4,
            ease: "power4.inOut", delay: 3.4,
            onComplete: () => { preloader.style.display = "none"; }
        });
    }

    // ===== 3. Custom Cursor =====
    if (window.innerWidth > 768) {
        const dot = document.querySelector(".cursor-dot");
        const ring = document.querySelector(".cursor-ring");
        if (dot && ring) {
            window.addEventListener("mousemove", (e) => {
                gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.04 });
                gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.5, ease: "power3.out" });
            });
            const hoverEls = document.querySelectorAll("a, button, .magnetic, .mcard, .svc-card, .rev-card, .mi, .fc, .mtab, .egc");
            hoverEls.forEach(el => {
                el.addEventListener("mouseenter", () => ring.classList.add("hovered"));
                el.addEventListener("mouseleave", () => ring.classList.remove("hovered"));
            });
        }
    }

    // ===== 4. Magnetic Buttons =====
    document.querySelectorAll(".magnetic").forEach(btn => {
        btn.addEventListener("mousemove", (e) => {
            const r = btn.getBoundingClientRect();
            gsap.to(btn, {
                x: (e.clientX - (r.left + r.width / 2)) * 0.3,
                y: (e.clientY - (r.top + r.height / 2)) * 0.3,
                duration: 0.5, ease: "power3.out"
            });
        });
        btn.addEventListener("mouseleave", () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.3)" });
        });
    });

    // ===== 5. Navbar =====
    const navbar = document.getElementById("navbar");
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 70);
    window.addEventListener("scroll", onScroll, { passive: true });

    // ===== 6. Mobile Menu =====
    const burger = document.getElementById("burger");
    const mobMenu = document.getElementById("mobMenu");
    const mobX = document.getElementById("mobX");
    if (burger && mobMenu) {
        burger.addEventListener("click", () => { mobMenu.classList.add("open"); burger.setAttribute("aria-expanded","true"); });
        mobX.addEventListener("click", () => { mobMenu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); });
        mobMenu.querySelectorAll("a").forEach(l => {
            l.addEventListener("click", () => { mobMenu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); });
        });
    }

    // ===== 7. Scroll Reveal =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    document.querySelectorAll(".fade-up, .reveal-img").forEach(el => observer.observe(el));

    // ===== 8. Hero Parallax =====
    gsap.to(".hero-media", {
        yPercent: 20, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
    });

    // ===== 9. Experience Section Parallax =====
    gsap.to(".exp-bg", {
        yPercent: 15, ease: "none",
        scrollTrigger: { trigger: ".exp-sec", start: "top bottom", end: "bottom top", scrub: true }
    });

    // ===== 10. GSAP Title Reveals =====
    document.querySelectorAll(".sec-title").forEach(el => {
        gsap.fromTo(el,
            { yPercent: 70, opacity: 0 },
            {
                yPercent: 0, opacity: 1, duration: 1.5, ease: "power4.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true }
            }
        );
    });

    // ===== 11. Menu Category Tabs =====
    const mtabs = document.querySelectorAll(".mtab");
    const mcards = document.querySelectorAll(".mcard");
    mtabs.forEach(tab => {
        tab.addEventListener("click", () => {
            mtabs.forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected","false"); });
            tab.classList.add("active"); tab.setAttribute("aria-selected","true");
            const cat = tab.getAttribute("data-cat");
            mcards.forEach(card => {
                const show = card.getAttribute("data-cat") === cat;
                if (show) {
                    card.style.display = "block";
                    gsap.from(card, { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" });
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // ===== 12. Animated Counters (Exp Stats) =====
    document.querySelectorAll(".es-n[data-target]").forEach(el => {
        const target = parseFloat(el.getAttribute("data-target"));
        const isDecimal = el.getAttribute("data-decimal") === "true";
        ScrollTrigger.create({
            trigger: el, start: "top 85%", once: true,
            onEnter: () => {
                gsap.to({ v: 0 }, {
                    v: target, duration: 2.2, ease: "power2.out",
                    onUpdate: function () {
                        const v = this.targets()[0].v;
                        el.innerHTML = isDecimal ? v.toFixed(1) : Math.round(v);
                    }
                });
            }
        });
    });

    // ===== 13. Services Cards Stagger =====
    gsap.from(".svc-card", {
        opacity: 0, y: 40, stagger: 0.1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: "#services", start: "top 75%", once: true }
    });

    // ===== 14. Gallery items stagger =====
    gsap.from(".mi", {
        opacity: 0, y: 30, stagger: 0.08, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: "#gallery", start: "top 80%", once: true }
    });

    // ===== 15. Form Submit =====
    const resForm = document.getElementById("resForm");
    if (resForm) {
        resForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = resForm.querySelector("button[type='submit']");
            const orig = btn.innerHTML;
            btn.innerHTML = '<i class="ri-check-line"></i> Rezervasyonunuz Alındı! En kısa sürede sizi arayacağız.';
            btn.style.background = "linear-gradient(135deg,#27ae60,#1a7a43)";
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.style.background = "";
                btn.disabled = false;
                resForm.reset();
            }, 5000);
        });
    }

    // ===== 16. Keyboard Navigation Support =====
    document.querySelectorAll(".mtab, .btn-primary, .btn-glass, .btn-outline").forEach(el => {
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
        });
    });
});
