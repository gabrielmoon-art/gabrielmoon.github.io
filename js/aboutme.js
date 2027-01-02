document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("particles");

  const PARTICLE_COUNT = 600;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    let p = document.createElement("div");
    p.classList.add("particle");

    p.style.top = Math.random() * 100 + "%";
    p.style.left = Math.random() * 100 + "%";

    let duration = 15 + Math.random() * 20;
    p.style.animationDuration = duration + "s";

    let size = 5 + Math.random() * 3;
    p.style.width = size + "px";
    p.style.height = size + "px";

    container.appendChild(p);
  }
});