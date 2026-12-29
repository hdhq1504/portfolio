// Turns public/about.png into a grey portrait without its blue backdrop.
// Run with: node scripts/cut-out-portrait.mjs
import sharp from "sharp";

const WIDTH = 960;
const HEIGHT = 1200;

const { data } = await sharp("public/about.png")
  .resize(WIDTH, HEIGHT, { fit: "cover", position: "top" })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const isBackdrop = (i) => {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
  return b - r > 34 && g > 125;
};

// Flood from the top edge, so the blue inside the collar is left alone.
const mask = Buffer.alloc(WIDTH * HEIGHT, 255);
const queue = Array.from({ length: WIDTH }, (_, x) => x);
while (queue.length) {
  const i = queue.pop();
  if (!mask[i] || !isBackdrop(i)) continue;
  mask[i] = 0;
  const x = i % WIDTH;
  if (x > 0) queue.push(i - 1);
  if (x < WIDTH - 1) queue.push(i + 1);
  if (i >= WIDTH) queue.push(i - WIDTH);
  if (i < WIDTH * (HEIGHT - 1)) queue.push(i + WIDTH);
}

const alpha = await sharp(mask, {
  raw: { width: WIDTH, height: HEIGHT, channels: 1 },
})
  .median(5)
  .blur(1.2)
  .toColourspace("b-w")
  .raw()
  .toBuffer();

const pixels = Buffer.alloc(WIDTH * HEIGHT * 4);
for (let i = 0; i < WIDTH * HEIGHT; i++) {
  const grey =
    0.35 * data[i * 3] + 0.5 * data[i * 3 + 1] + 0.15 * data[i * 3 + 2];
  pixels.fill(Math.round(grey), i * 4, i * 4 + 3);
  pixels[i * 4 + 3] = alpha[i];
}

const { size } = await sharp(pixels, {
  raw: { width: WIDTH, height: HEIGHT, channels: 4 },
})
  .webp({ quality: 84 })
  .toFile("public/portrait.webp");
console.log(`public/portrait.webp, ${Math.round(size / 1024)} KB`);
