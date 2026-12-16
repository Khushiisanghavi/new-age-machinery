const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
  } catch (err) {
    console.error('Error executing:', cmd);
    if (err.stderr) console.error(err.stderr.toString());
    throw err;
  }
}

console.log('=== STEP 1: PREPARE NAM LOGO BADGES & WATERMARKS ===');

// Master high-res nameplate badge (assets/logo/nam-badge.png)
// Create a corner watermark for all product cards (135x40)
run(`convert assets/logo/nam-badge.png -resize 135x40\\! assets/logo/nam-watermark.png`);

function applyBadge(imagePath, x, y, w, h) {
  if (!fs.existsSync(imagePath)) {
    console.log('Skipping missing file:', imagePath);
    return;
  }
  const badgeFile = `/tmp/nam_${w}_${h}.png`;
  run(`convert assets/logo/nam-badge.png -resize ${w}x${h}\\! "${badgeFile}"`);
  const tmpOut = `/tmp/badge_out_${path.basename(imagePath)}`;
  run(`convert "${imagePath}" "${badgeFile}" -geometry +${x}+${y} -composite "${tmpOut}"`);
  fs.copyFileSync(tmpOut, imagePath);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
  console.log(`✓ Placed NAM badge on ${imagePath} at +${x}+${y} (${w}x${h})`);
}

function cleanRegion(imagePath, color, x1, y1, x2, y2) {
  if (!fs.existsSync(imagePath)) return;
  const tmpOut = `/tmp/clean_out_${path.basename(imagePath)}`;
  run(`convert "${imagePath}" -fill "${color}" -draw "rectangle ${x1},${y1} ${x2},${y2}" "${tmpOut}"`);
  fs.copyFileSync(tmpOut, imagePath);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

function patchGearTexture(imagePath, srcX, srcY, dstX, dstY, w, h) {
  if (!fs.existsSync(imagePath)) return;
  const patchFile = `/tmp/patch_${w}_${h}.jpg`;
  run(`convert "${imagePath}" -crop ${w}x${h}+${srcX}+${srcY} "${patchFile}"`);
  const tmpOut = `/tmp/tex_out_${path.basename(imagePath)}`;
  run(`convert "${imagePath}" "${patchFile}" -geometry +${dstX}+${dstY} -composite "${tmpOut}"`);
  fs.copyFileSync(tmpOut, imagePath);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

console.log('=== STEP 2: REPLACE BHAVYA BADGES ON INDIVIDUAL MACHINES ===');

// 1. Shearing Machine
cleanRegion('assets/products/sheet-metal/ncs-shearing-machine.jpg', '#0c1a3b', 370, 185, 545, 255);
applyBadge('assets/products/sheet-metal/ncs-shearing-machine.jpg', 398, 120, 132, 38);

// 2. Press Brake
applyBadge('assets/products/press/ncf-press-brake.jpg', 422, 120, 56, 22);

// 3. HSG Surface Grinder
applyBadge('assets/products/grinding/hsg-surface-grinder.jpg', 248, 385, 160, 48);

// 4. Cylindrical Grinder BMTU & duplicate
for (const p of ['assets/products/grinding/cylindrical-grinder-bmtu.jpg', 'assets/products/grinding/cylindrical-grinder.jpg']) {
  applyBadge(p, 232, 392, 102, 32);
  applyBadge(p, 705, 352, 48, 16);
}

// 5. HRD Radial Drill
applyBadge('assets/products/drilling/hrd-radial-drill.jpg', 228, 160, 46, 22);
applyBadge('assets/products/drilling/hrd-radial-drill.jpg', 665, 165, 35, 15);

// 6. Bolt Threading Machine
applyBadge('assets/products/drilling/bolt-threading-machine.jpg', 122, 100, 66, 36);

// 7. H-Type Hydraulic Press
applyBadge('assets/products/press/h-type-hydraulic-press.jpg', 422, 84, 80, 32);
applyBadge('assets/products/press/h-type-hydraulic-press.jpg', 294, 108, 44, 18);

// 8. HST Series Lathe
applyBadge('assets/products/lathe/hst-series-lathe.jpg', 352, 346, 126, 36);
applyBadge('assets/products/lathe/hst-series-lathe.jpg', 654, 346, 58, 24);

// 9. BGH Series Lathe & duplicate
for (const p of ['assets/products/lathe/bgh-lathe-machine.jpg', 'assets/products/lathe/bgh-series-lathe.jpg']) {
  applyBadge(p, 674, 204, 86, 28);
  applyBadge(p, 282, 268, 48, 22);
}

// 10. Double Column Bandsaw
applyBadge('assets/products/bandsaw/double-column-plc-bandsaw.jpg', 188, 198, 104, 34);
applyBadge('assets/products/bandsaw/double-column-plc-bandsaw.jpg', 238, 308, 88, 36);

// 11. BDH 280P Bandsaw
applyBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 512, 182, 88, 28);
applyBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 512, 303, 74, 26);
applyBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 716, 346, 68, 25);
cleanRegion('assets/products/bandsaw/bdh-280p-bandsaw.jpg', '#1b6db5', 530, 325, 640, 342);

// 12. BSG Manual Surface Grinder
applyBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 115, 355, 64, 24);
applyBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 382, 280, 60, 22);
applyBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 626, 388, 126, 46);

// 13. NCB Pipe Bending
applyBadge('assets/products/sheet-metal/ncb-pipe-bending.jpg', 354, 268, 62, 25);

// 14. Pan Box Folding Machine
applyBadge('assets/products/sheet-metal/pan-box-folding-machine.jpg', 312, 252, 76, 26);
applyBadge('assets/products/sheet-metal/pan-box-folding-machine.jpg', 628, 242, 38, 18);

// 15. Turret Milling Machine
patchGearTexture('assets/products/milling/vertical-turret-milling.jpg', 430, 20, 20, 20, 170, 200);
applyBadge('assets/products/milling/vertical-turret-milling.jpg', 308, 60, 34, 18);
applyBadge('assets/products/milling/vertical-turret-milling.jpg', 558, 52, 28, 15);

// 16. Slotting Machine
cleanRegion('assets/products/specialized/bhs-slotting-machine.jpg', 'white', 190, 380, 360, 560);
applyBadge('assets/products/specialized/bhs-slotting-machine.jpg', 428, 20, 24, 16);
applyBadge('assets/products/specialized/bhs-slotting-machine.jpg', 520, 260, 28, 20);

console.log('=== STEP 3: APPLY BRAND WATERMARK TO EVERY SINGLE PRODUCT IMAGE ===');

function walk(dir) {
  let list = [];
  for (const item of fs.readdirSync(dir)) {
    const p = path.join(dir, item);
    if (fs.statSync(p).isDirectory()) list = list.concat(walk(p));
    else if (p.endsWith('.jpg') || p.endsWith('.png')) list.push(p);
  }
  return list;
}

const allProducts = walk('assets/products');
console.log(`Applying official NAM brand watermark to ${allProducts.length} images...`);

for (const prodFile of allProducts) {
  const tmpOut = `/tmp/watermark_out_${path.basename(prodFile)}`;
  run(`convert "${prodFile}" assets/logo/nam-watermark.png -geometry +765+15 -composite "${tmpOut}"`);
  fs.copyFileSync(tmpOut, prodFile);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

console.log('=== ALL PRODUCT IMAGES BRANDED WITH NEW AGE MACHINERY (NAM)! ===');
