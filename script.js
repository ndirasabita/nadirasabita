const container = document.querySelector(".boxs");

  function generateBoxes() {
    container.innerHTML = "";

    const boxSize = Math.max(window.innerWidth / 20, 40);
    const cols = Math.ceil(window.innerWidth / boxSize);
    const rows = Math.ceil(window.innerHeight / boxSize);
    const totalBoxes = cols * rows;

    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    for (let i = 0; i < totalBoxes; i++) {
      const box = document.createElement("div");
      box.className = "box";
      container.appendChild(box);
    }
  }

  generateBoxes();
  window.addEventListener("resize", generateBoxes);