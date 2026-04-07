// Skills page specific animations
if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".skills h2, .skills .section-label, .skills .section-sub", {
    scrollTrigger: { trigger: ".skills", start: "top 80%" },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power2.out",
  });

  gsap.from(".skill-card", {
    scrollTrigger: {
      trigger: ".skills-container",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.4)",
  });
}
