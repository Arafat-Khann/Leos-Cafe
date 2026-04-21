const fs = require("fs");
const path = require("path");
const { createWorker } = require("tesseract.js");

(async () => {
  const menuDir = path.join(process.cwd(), "menu");
  const files = fs.readdirSync(menuDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const worker = await createWorker("eng");
  let out = "";

  for (const file of files) {
    const full = path.join(menuDir, file);
    const { data } = await worker.recognize(full);
    out += `\n===== ${file} =====\n`;
    out += data.text + "\n";
  }

  await worker.terminate();
  fs.writeFileSync(path.join(process.cwd(), "menu", "ocr-output.txt"), out, "utf8");
  console.log("OCR done. Output saved to menu/ocr-output.txt");
})();
