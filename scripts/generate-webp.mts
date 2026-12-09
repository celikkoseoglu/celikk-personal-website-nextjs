// Writes a .webp sibling for every blog PNG so MediaCarousel can serve the
// smaller format through <picture>. Up-to-date outputs are skipped, so
// repeated dev starts stay fast. Outputs are gitignored.
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = "public/images/blogPost";
const WEBP_QUALITY = 80;

const isStale = async (source: string, target: string) => {
  const targetStats = await stat(target).catch(() => null);
  return (
    targetStats === null || targetStats.mtimeMs < (await stat(source)).mtimeMs
  );
};

const entries = await readdir(SOURCE_DIR, { recursive: true });
const pngs = entries
  .filter((entry) => entry.endsWith(".png"))
  .map((entry) => path.join(SOURCE_DIR, entry));

let converted = 0;
await Promise.all(
  pngs.map(async (png) => {
    const webp = png.replace(/\.png$/, ".webp");
    if (await isStale(png, webp)) {
      await sharp(png).webp({ quality: WEBP_QUALITY }).toFile(webp);
      converted += 1;
    }
  })
);

console.log(
  `webp: ${converted} generated, ${pngs.length - converted} up to date`
);
