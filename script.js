// ===================== PARTICLE CANVAS =====================
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
canvas.style.cssText =
  "position:fixed;top:0;left:0;z-index:0;pointer-events:none;";

const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

for (let i = 0; i < 90; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    speed: Math.random() * 0.6 + 0.2,
    opacity: Math.random() * 0.4 + 0.1,
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
    ctx.fill();
    p.y += p.speed;
    if (p.y > canvas.height) {
      p.y = 0;
      p.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===================== FLOATING CIRCLES =====================
const circles = document.querySelectorAll(".hero .floating-circle");
if (circles.length && typeof gsap !== "undefined") {
  document.addEventListener("mousemove", (e) => {
    circles.forEach((c, i) => {
      gsap.to(c, {
        x: (e.clientX - window.innerWidth / 2) * (0.03 + i * 0.01),
        y: (e.clientY - window.innerHeight / 2) * (0.03 + i * 0.01),
        duration: 0.8,
        ease: "power2.out",
      });
    });
  });
}

// ===================== PAGE TRANSITIONS =====================
if (typeof gsap !== "undefined") {
  // Fade in on load
  gsap.from("body", { opacity: 100, duration: 0.5, ease: "power2.out" });

  document.querySelectorAll(".transition-btn, .nav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const href = btn.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      gsap.to("body", {
        opacity: 0,
        duration: 0.35,
        onComplete: () => {
          window.location.href = href;
        },
      });
    });
  });

  // ===================== HERO ANIMATIONS =====================
  if (document.querySelector(".hero-title")) {
    const tl = gsap.timeline();
    tl.from(".hero-eyebrow", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    })
      .from(
        ".hero-title",
        { y: 50, opacity: 0, duration: 0.8, ease: "back.out(1.4)" },
        "-=0.3",
      )
      .from(
        ".hero-subtitle",
        { y: 30, opacity: 0, duration: 0.7, ease: "power2.out" },
        "-=0.4",
      )
      .from(
        ".hero-actions .btn",
        { y: 20, opacity: 10, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.3",
      );

    // Subtle glow pulse on title
    gsap.to(".hero-title", {
      textShadow: "0 0 30px rgba(0,240,255,0.25)",
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: "sine.inOut",
    });
  }

  // ===================== SCROLL ANIMATIONS =====================
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils
    .toArray(".about, .projects, .skills, .portfolio")
    .forEach((section) => {
      gsap.from(section.querySelectorAll("h2, p, .section-label"), {
        scrollTrigger: { trigger: section, start: "top 80%" },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
      });
    });

  gsap.from(".card", {
    scrollTrigger: { trigger: ".cards-container", start: "top 85%" },
    y: 30,
    opacity: 10,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
  });
}
