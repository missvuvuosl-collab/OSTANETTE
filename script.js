const controls = document.getElementById("controls");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const sizeSelect = document.getElementById("size");
const styleSelect = document.getElementById("style");
const colorPrimary = document.getElementById("color-primary");
const colorSecondary = document.getElementById("color-secondary");
const colorAccent = document.getElementById("color-accent");
const generateButton = document.getElementById("generate");
const downloadButton = document.getElementById("download");
const loader = document.getElementById("loader");
const deviceScale = window.devicePixelRatio || 1;

const palette = () => [
  colorPrimary.value,
  colorSecondary.value,
  colorAccent.value,
];

const randomBetween = (min, max) => Math.random() * (max - min) + min;

const setCanvasSize = () => {
  const size = Number(sizeSelect.value);
  canvas.width = size * deviceScale;
  canvas.height = size * deviceScale;
  ctx.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
};

const clearCanvas = (background) => {
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
};

const drawShapes = (colors) => {
  clearCanvas("#ffffff");
  for (let i = 0; i < 10; i += 1) {
    const size = randomBetween(80, canvas.width / 2.5);
    const x = randomBetween(0, canvas.width - size);
    const y = randomBetween(0, canvas.height - size);
    const radius = randomBetween(16, size / 2);

    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + size, y, x + size, y + size, radius);
    ctx.arcTo(x + size, y + size, x, y + size, radius);
    ctx.arcTo(x, y + size, x, y, radius);
    ctx.arcTo(x, y, x + size, y, radius);
    ctx.closePath();
    ctx.fill();
  }
};

const drawGradient = (colors) => {
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.5, colors[1]);
  gradient.addColorStop(1, colors[2]);
  clearCanvas(gradient);

  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  for (let i = 0; i < 6; i += 1) {
    const radius = randomBetween(80, 160);
    const x = randomBetween(radius, canvas.width - radius);
    const y = randomBetween(radius, canvas.height - radius);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
};

const drawPattern = (colors) => {
  clearCanvas(colors[2]);
  const step = canvas.width / 8;
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const centerX = col * step + step / 2;
      const centerY = row * step + step / 2;
      const size = step / 2.4;
      ctx.fillStyle = (row + col) % 2 === 0 ? colors[0] : colors[1];
      ctx.beginPath();
      ctx.arc(centerX, centerY, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};

const generateImage = () => {
  if (!ctx) {
    return;
  }

  loader.classList.add("visible");
  window.requestAnimationFrame(() => {
    setCanvasSize();
    const colors = palette();

    switch (styleSelect.value) {
      case "gradient":
        drawGradient(colors);
        break;
      case "pattern":
        drawPattern(colors);
        break;
      default:
        drawShapes(colors);
    }

    loader.classList.remove("visible");
  });
};

const downloadImage = () => {
  if (!ctx) {
    return;
  }
  const link = document.createElement("a");
  link.download = "image-simple.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

controls.addEventListener("submit", (event) => {
  event.preventDefault();
});
sizeSelect.addEventListener("change", generateImage);
styleSelect.addEventListener("change", generateImage);
colorPrimary.addEventListener("input", generateImage);
colorSecondary.addEventListener("input", generateImage);
colorAccent.addEventListener("input", generateImage);

generateButton.addEventListener("click", generateImage);
downloadButton.addEventListener("click", downloadImage);

setCanvasSize();
generateImage();
