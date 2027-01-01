// Generiranje: node tools/generate-og-image.cjs
// Ako Playwright nije instaliran lokalno, postavite NODE_PATH na mapu node_modules.
// Potrebni su Playwright, Chrome i Python Pillow.
const path = require("path");
const fs = require("fs");
const os = require("os");
const { pathToFileURL } = require("url");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");

function loadPlaywright() {
  try {
    return require("playwright");
  } catch (err) {
    if (err.code !== "MODULE_NOT_FOUND") throw err;
    return require("playwright-core");
  }
}

(async () => {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : fs.existsSync("/usr/bin/google-chrome") ? { executablePath: "/usr/bin/google-chrome" } : {}),
    headless: true,
    args: ["--no-sandbox", "--allow-file-access-from-files"],
    timeout: 20000,
  });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dh-og-"));
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    await page.goto(pathToFileURL(path.join(root, "tools/og-image.html")).href);
    const check = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.decode()));
      return {
        inter: document.fonts.check("25px Inter"),
        grotesk: document.fonts.check('650 80px "Space Grotesk"', "Manje papira. Više posla odrađenog."),
        fonts: [...document.fonts].map(f => f.family + " " + f.status),
        boxes: [...document.querySelectorAll(".logo, h1 span, .footer")].map(el => {
          const r = el.getBoundingClientRect();
          return { text: el.textContent || el.alt, x: r.x, y: r.y, right: r.right, bottom: r.bottom };
        }),
      };
    });
    console.log(JSON.stringify(check));
    const raw = path.join(tmp, "raw.png");
    await page.screenshot({ path: raw, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    execFileSync("python3", ["-c", `
import io, sys
from PIL import Image
image = Image.open(sys.argv[1]).convert("RGB")
assert image.size == (1200, 630)
for colors in (None, 256, 128):
    candidate = image if colors is None else image.quantize(colors=colors, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    buf = io.BytesIO()
    candidate.save(buf, format="PNG", optimize=True)
    data = buf.getvalue()
    if len(data) < 300000:
        open(sys.argv[2], "wb").write(data)
        print(f"{sys.argv[2]}: 1200x630, {len(data)} bajtova")
        break
else:
    raise SystemExit("Slika je veća od 300 KB.")
`, raw, path.join(root, "og-image.png")], { stdio: "inherit" });
  } finally {
    await browser.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch(e => { console.error(e); process.exit(1); });
