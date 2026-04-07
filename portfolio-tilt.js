// 3D tilt effect on project cards
document.querySelectorAll(".project-card").forEach((card) => {
  const inner = card.querySelector(".project-card-inner");
  if (!inner) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateX = ((y - midY) / midY) * 6;
    const rotateY = ((x - midX) / midX) * 6;
    inner.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "rotateX(0deg) rotateY(0deg)";
    inner.style.transition = "transform 0.4s ease";
  });

  card.addEventListener("mouseenter", () => {
    inner.style.transition = "transform 0.1s ease";
  });
});
