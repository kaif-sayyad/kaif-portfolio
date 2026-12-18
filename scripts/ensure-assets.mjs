import fs from "node:fs";
import path from "node:path";

const targetDir = path.join(
  process.cwd(),
  "public",
  "projects",
  "handwritten-digit"
);

const assets = [
  [
    "cnn-accuracy.png",
    "https://raw.githubusercontent.com/kaif-sayyad/Handwritten-Digit-Classification/main/screenshots/CNN%20accuracy.png",
  ],
  [
    "cnn-confusion-matrix.png",
    "https://raw.githubusercontent.com/kaif-sayyad/Handwritten-Digit-Classification/main/screenshots/CNN%20confusion%20matrix.png",
  ],
  [
    "rnn-accuracy.png",
    "https://raw.githubusercontent.com/kaif-sayyad/Handwritten-Digit-Classification/main/screenshots/RNN%20accuracy.png",
  ],
  [
    "rnn-confusion-matrix.png",
    "https://raw.githubusercontent.com/kaif-sayyad/Handwritten-Digit-Classification/main/screenshots/RNN%20confusion%20matrix.png",
  ],
];

fs.mkdirSync(targetDir, { recursive: true });

for (const [filename, url] of assets) {
  const dest = path.join(targetDir, filename);
  if (fs.existsSync(dest)) continue;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${filename}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}
