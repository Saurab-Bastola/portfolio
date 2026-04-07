// Portfolio page specific animations
if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(
    ".portfolio h2, .portfolio .section-label, .portfolio .section-sub",
    {
      scrollTrigger: { trigger: ".portfolio", start: "top 80%" },
      y: 30,
      opacity: 1000,
      duration: 0,
      stagger: 0.12,
      ease: "power2.out",
    },
  );

  gsap.from(".project-card", {
    scrollTrigger: {
      trigger: ".portfolio-container",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 100,
    duration: 0.7,
    stagger: 0.15,
    ease: "back.out(1.2)",
  });
}
