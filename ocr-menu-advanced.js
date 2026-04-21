const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { createWorker, PSM } = require("tesseract.js");

(async () => {
  const menuDir = path.join(process.cwd(), "menu");
  const preDir = path.join(menuDir, "preprocessed");
  if (!fs.existsSync(preDir)) fs.mkdirSync(preDir, { recursive: true });

  const files = fs.readdirSync(menuDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const file of files) {
    const input = path.join(menuDir, file);
    const output = path.join(preDir, file.replace(/\.(jpe?g|png|webp)$/i, "-prep.png"));
    await sharp(input)
      .resize({ width: 2400, withoutEnlargement: false })
      .grayscale()
      .normalize()
      .sharpen({ sigma: 1.4 })
      .png()
      .toFile(output);
  }

  const worker = await createWorker("eng");
  await worker.setParameters({
    tessedit_pageseg_mode: PSM.SINGLE_BLOCK,
    preserve_interword_spaces: "1",
    user_defined_dpi: "300",
  });

  let out = "";
  for (const file of fs.readdirSync(preDir).filter((f) => f.endsWith(".png"))) {
    const full = path.join(preDir, file);
    const { data } = await worker.recognize(full);
    out += `\n===== ${file} =====\n`;
    out += data.text + "\n";
  }

  await worker.terminate();
  fs.writeFileSync(path.join(menuDir, "ocr-output-preprocessed.txt"), out, "utf8");
  console.log("Done: menu/ocr-output-preprocessed.txt");
})();
