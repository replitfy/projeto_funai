const pointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
const brand = document.querySelector(".brand");

if (brand && pointer.matches) {
  const mark = brand.querySelector(".brand-mark");

  brand.addEventListener("pointermove", (event) => {
    const box = brand.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;

    mark.style.setProperty("--tilt-x", `${-y * 14}deg`);
    mark.style.setProperty("--tilt-y", `${x * 18}deg`);
  });

  brand.addEventListener("pointerleave", () => {
    mark.style.removeProperty("--tilt-x");
    mark.style.removeProperty("--tilt-y");
  });
}
