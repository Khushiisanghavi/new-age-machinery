const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function walk(dir) {
  let list = [];
  for (const item of fs.readdirSync(dir)) {
    const p = path.join(dir, item);
    if (fs.statSync(p).isDirectory()) list = list.concat(walk(p));
    else if (p.endsWith('.jpg') || p.endsWith('.png')) list.push(p);
  }
  return list;
}

const files = walk('assets/products');
console.log(`Checking ${files.length} images...`);

for (const file of files) {
  // Connected components of red pixels
  // Bhavya red logo has rgb around (180-230, 20-50, 20-50)
  try {
    const cmd = `convert "${file}" -fuzz 25% -fill black +opaque 'srgb(180,30,30)' -fill white -opaque 'srgb(180,30,30)' -define connected-components:verbose=true -connected-components 8 null:`;
    const out = execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
    const lines = out.split('\n');
    const matches = [];
    for (const line of lines) {
      if (line.includes('srgb(255,255,255)')) {
        // match: "id: WxH+X+Y CX,CY Area ..."
        const m = line.trim().match(/(\d+)x(\d+)\+(\d+)\+(\d+)\s+([\d.]+),([\d.]+)\s+(\d+)/);
        if (m) {
          const [_, w, h, x, y, cx, cy, area] = m;
          const a = parseInt(area, 10);
          // Bhavya red triangle area is usually 10 to 400 pixels
          if (a >= 8 && a <= 500) {
            matches.push({ x: parseInt(x), y: parseInt(y), w: parseInt(w), h: parseInt(h), a });
          }
        }
      }
    }
    if (matches.length > 0) {
      console.log(`${file}: found ${matches.length} red marker(s):`, JSON.stringify(matches));
    }
  } catch (err) {
    // Ignore
  }
}
