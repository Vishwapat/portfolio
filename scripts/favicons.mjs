// renders the vp mark (blue italic serif plus the square pen dot from the header) at every icon size and writes favicon.ico, icon.svg and manifest pngs
// usage: node scripts/favicons.mjs
// the svg step needs satori, installed only for the run: npm i --no-save satori
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import sharp from "sharp";

const paper = "#f6f3ec";
const cobalt = "#2440b8";
const font = (await readFile("src/assets/fonts/InstrumentSerif-Italic.ttf")).toString("base64");

// small sizes get a heavier, larger mark so it survives 16px
const markup = (size) => {
  const small = size <= 32;
  const fontSize = Math.round(size * (small ? 0.78 : 0.62));
  const dot = Math.max(2, Math.round(size * (small ? 0.13 : 0.09)));
  return `<!doctype html><html><head><style>
    @font-face { font-family: Serif; src: url(data:font/ttf;base64,${font}); }
    html, body { margin: 0; width: ${size}px; height: ${size}px; }
    body { background: ${paper}; display: flex; align-items: center; justify-content: center;
      font-family: Serif; font-style: italic; color: ${cobalt}; overflow: hidden; }
    .mark { display: flex; align-items: flex-end; transform: translateX(-${Math.round(size * 0.02)}px); }
    span { font-size: ${fontSize}px; line-height: 0.78; letter-spacing: ${small ? "-0.03em" : "-0.03em"};
      ${small ? "-webkit-text-stroke: " + size / 48 + "px " + cobalt + ";" : ""} }
    i { display: block; width: ${dot}px; height: ${dot}px; background: ${cobalt};
      margin-left: ${Math.round(size * 0.03)}px; margin-bottom: ${Math.round(size * 0.02)}px; }
  </style></head><body><div class="mark"><span>VP</span><i></i></div></body></html>`;
};

const browser = await chromium.launch();
const page = await browser.newPage();
const render = async (size) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(markup(size));
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ type: "png" });
};

// render big and downsample for clean antialiasing at tiny sizes
const pngAt = async (size) =>
  sharp(await render(size * 4))
    .resize(size, size)
    .ensureAlpha()
    .png()
    .toBuffer();

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(pngAt));
const icon192 = await pngAt(192);
const icon512 = await sharp(await render(512))
  .png()
  .toBuffer();
await browser.close();

// ico container with embedded png frames
const header = Buffer.alloc(6 + 16 * icoImages.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoImages.length, 4);
let offset = header.length;
icoImages.forEach((img, i) => {
  const entry = 6 + i * 16;
  header.writeUInt8(icoSizes[i] % 256, entry);
  header.writeUInt8(icoSizes[i] % 256, entry + 1);
  header.writeUInt8(0, entry + 2);
  header.writeUInt8(0, entry + 3);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(img.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += img.length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...icoImages]));
await writeFile("public/icon-192.png", icon192);
await writeFile("public/icon-512.png", icon512);

// vector favicon: satori converts the serif glyphs to paths, so no font ships with the svg.
// kept out of package.json since it is a one off build tool with an open upstream advisory
const satori = await import("satori").then((m) => m.default).catch(() => null);
const fontData = await readFile("src/assets/fonts/InstrumentSerif-Italic.ttf");
if (satori) {
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: 64,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: paper,
          color: cobalt,
          fontFamily: "Serif",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", alignItems: "flex-end" },
              children: [
                {
                  type: "span",
                  props: {
                    style: {
                      fontSize: 42,
                      lineHeight: 0.78,
                      letterSpacing: -0.5,
                      WebkitTextStroke: `1.2px ${cobalt}`,
                    },
                    children: "VP",
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      width: 7,
                      height: 7,
                      marginLeft: 2,
                      marginBottom: 1,
                      background: cobalt,
                    },
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 64,
      height: 64,
      fonts: [{ name: "Serif", data: fontData, weight: 400, style: "italic" }],
    },
  );
  await writeFile("src/app/icon.svg", svg + "\n");
  console.log("wrote icon.svg");
} else {
  console.log("satori not installed, kept existing icon.svg");
}
console.log("wrote favicon.ico (16, 32, 48), icon-192.png, icon-512.png");
