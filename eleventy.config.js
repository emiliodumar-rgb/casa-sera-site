import path from "node:path";
import fs from "node:fs";
import Image from "@11ty/eleventy-img";
import sharp from "sharp";
import photos from "./src/_data/photos.js";
import site from "./src/_data/site.js";

const IMG_DIR = "src/assets/images";
const OUT = "_site";

const imageOptions = {
  widths: [480, 800, 1200, 1800, 2400],
  formats: ["avif", "webp", "jpeg"],
  outputDir: `${OUT}/img/`,
  urlPath: "/img/",
  sharpAvifOptions: { quality: 52 },
  sharpWebpOptions: { quality: 74 },
  sharpJpegOptions: { quality: 78, mozjpeg: true, progressive: true },
  filenameFormat: (id, src, width, format) =>
    `${path.basename(src, path.extname(src)).toLowerCase()}-${width}.${format}`,
};

function lookup(key) {
  const p = photos[key];
  if (!p) throw new Error(`No photo called "${key}" in src/_data/photos.js`);
  return p;
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "src/assets/fonts": "assets/fonts",
    "src/assets/video": "assets/video",
    "src/assets/js": "assets/js",
    "src/assets/css": "assets/css",
    "src/assets/favicon.svg": "favicon.svg",
    "src/assets/favicon-32.png": "favicon-32.png",
    "src/assets/apple-touch-icon.png": "apple-touch-icon.png",
    "src/assets/email-logo.png": "email-logo.png",
  });
  eleventyConfig.addWatchTarget("src/assets/css/");

  /**
   * {% figure "spin", "(min-width: 60em) 40vw, 100vw", { eager: true } %}
   * Outputs a responsive <picture> (AVIF/WebP/JPEG, 5 sizes, lazy-loaded).
   */
  eleventyConfig.addAsyncShortcode("figure", async function (key, sizes = "100vw", opts = {}) {
    const p = lookup(key);
    const meta = await Image(path.join(IMG_DIR, p.src), imageOptions);
    const pic = Image.generateHTML(meta, {
      alt: p.alt,
      sizes,
      loading: opts.eager ? "eager" : "lazy",
      decoding: "async",
      ...(opts.eager ? { fetchpriority: "high" } : {}),
    });
    return `<figure class="photo">${pic}</figure>`;
  });

  // Just the URL of one size (for CSS backgrounds, posters, etc.)
  eleventyConfig.addAsyncShortcode("photoUrl", async function (key, width = 1200) {
    const p = lookup(key);
    const meta = await Image(path.join(IMG_DIR, p.src), { ...imageOptions, widths: [width], formats: ["jpeg"] });
    return meta.jpeg[0].url;
  });

  // 1200×630 crop for social sharing previews (Open Graph).
  eleventyConfig.addAsyncShortcode("ogImage", async function (key) {
    const p = lookup(key);
    const name = `${key}.jpg`;
    const dest = path.join(OUT, "og", name);
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      // ogY (0 = top, 1 = bottom) in photos.js picks the band for tall photos; otherwise sharp guesses.
      let img = sharp(path.join(IMG_DIR, p.src)).rotate();
      if (p.ogY != null) {
        const { data, info } = await img.resize({ width: 1200 }).toBuffer({ resolveWithObject: true });
        const top = Math.max(0, Math.round((info.height - 630) * p.ogY));
        img = sharp(data).extract({ left: 0, top, width: 1200, height: Math.min(630, info.height - top) });
      } else {
        img = img.resize(1200, 630, { fit: "cover", position: "attention" });
      }
      await img.jpeg({ quality: 80, mozjpeg: true }).toFile(dest);
    }
    return `${site.url}/og/${name}`;
  });

  // True once a photo's file actually exists (lets a slot wait for its picture).
  eleventyConfig.addFilter("hasPhoto", (key) => !!photos[key] && fs.existsSync(path.join(IMG_DIR, photos[key].src)));
  eleventyConfig.addFilter("alt", (key) => lookup(key).alt);
  eleventyConfig.addFilter("absolute", (url) => new URL(url, site.url).href);

  return {
    dir: { input: "src", output: OUT, includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
