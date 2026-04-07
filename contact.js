// ===================== COPY EMAIL =====================
function copyEmail() {
  const email = document.getElementById("emailText").innerText;
  const btn = document.getElementById("copyBtn");

  navigator.clipboard.writeText(email).then(() => {
    // Show popup
    const popup = document.getElementById("copyPopup");
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 2500);

    // Update button temporarily
    btn.textContent = "✓ Copied!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "Copy Email";
      btn.classList.remove("copied");
    }, 2500);
  });
}

// ===================== CURSOR DOT =====================
const dot = document.getElementById("cursorDot");
if (dot) {
  document.addEventListener("mousemove", (e) => {
    dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
  });
}
