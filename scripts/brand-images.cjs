const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: 'pipe' });
  } catch (err) {
    console.error('Command failed:', cmd);
    console.error(err.stderr || err.message);
    throw err;
  }
}

console.log('--- GENERATING NAM CORNER WATERMARK ---');
// Create a modern, subtle NAM corner brand badge (160x42)
// White background with subtle border, NAM logo and "NEW AGE MACHINERY"
run(`convert assets/logo/nam-badge.png -resize 160x48 assets/logo/nam-watermark.png`);

console.log('--- REPLACING BHAVYA BADGES ON PRODUCT IMAGES ---');

/**
 * Replace badge at (x, y, w, h) with NAM badge
 */
function replaceBadge(imagePath, x, y, w, h) {
  if (!fs.existsSync(imagePath)) {
    console.log('File not found:', imagePath);
    return;
  }
  console.log(`Patching badge on ${imagePath} at +${x}+${y} (${w}x${h})`);
  // Resize badge to w x h and composite
  const tempBadge = `/tmp/badge_${w}_${h}.png`;
  run(`convert assets/logo/nam-badge.png -resize ${w}x${h}\\! "${tempBadge}"`);
  run(`composite -geometry +${x}+${y} "${tempBadge}" "${imagePath}" "${imagePath}"`);
}

/**
 * Remove educational badge on vertical turret milling
 * Gear texture is above y=332. Badge is at +32+70, size ~145x145.
 * We sample gear texture from +440+70 and composite.
 */
function cleanTurretMilling() {
  const img = 'assets/products/milling/vertical-turret-milling.jpg';
  console.log('Cleaning educational badge on', img);
  run(`convert "${img}" -crop 145x145+440+70 /tmp/gear_patch.jpg`);
  run(`composite -geometry +32+70 /tmp/gear_patch.jpg "${img}" "${img}"`);
}

/**
 * Remove educational badge on slotting machine
 * Badge is at +200+390, size ~150x150 in pure white area.
 */
function cleanSlottingMachine() {
  const img = 'assets/products/specialized/bhs-slotting-machine.jpg';
  console.log('Cleaning educational badge on', img);
  run(`convert "${img}" -fill white -draw "rectangle 200,390 350,545" "${img}"`);
}

// 1. Sheet Metal Shearing Machine
replaceBadge('assets/products/sheet-metal/ncs-shearing-machine.jpg', 395, 198, 135, 48);

// 2. Press Brake
replaceBadge('assets/products/press/ncf-press-brake.jpg', 450, 198, 62, 28);

// 3. Surface Grinder HSG
replaceBadge('assets/products/grinding/hsg-surface-grinder.jpg', 268, 638, 160, 55);

// 4. Cylindrical Grinder BMTU & duplicate
replaceBadge('assets/products/grinding/cylindrical-grinder-bmtu.jpg', 248, 650, 110, 45);
replaceBadge('assets/products/grinding/cylindrical-grinder-bmtu.jpg', 762, 600, 56, 20);
replaceBadge('assets/products/grinding/cylindrical-grinder.jpg', 248, 650, 110, 45);
replaceBadge('assets/products/grinding/cylindrical-grinder.jpg', 762, 600, 56, 20);

// 5. Radial Drill HRD
replaceBadge('assets/products/drilling/hrd-radial-drill.jpg', 245, 270, 55, 24);
replaceBadge('assets/products/drilling/hrd-radial-drill.jpg', 725, 273, 40, 18);

// 6. Bolt Threading Machine
replaceBadge('assets/products/drilling/bolt-threading-machine.jpg', 135, 165, 70, 32);

// 7. NCB Pipe Bending Machine
replaceBadge('assets/products/sheet-metal/ncb-pipe-bending.jpg', 388, 448, 65, 28);

// 8. H-Type Hydraulic Press
replaceBadge('assets/products/press/h-type-hydraulic-press.jpg', 455, 140, 82, 30);
replaceBadge('assets/products/press/h-type-hydraulic-press.jpg', 318, 182, 48, 22);

// 9. HST Series Lathe
replaceBadge('assets/products/lathe/hst-series-lathe.jpg', 378, 575, 138, 40);
replaceBadge('assets/products/lathe/hst-series-lathe.jpg', 710, 575, 65, 28);

// 10. BGH Lathe Machine & duplicate
replaceBadge('assets/products/lathe/bgh-lathe-machine.jpg', 750, 355, 85, 28);
replaceBadge('assets/products/lathe/bgh-lathe-machine.jpg', 305, 448, 50, 25);
replaceBadge('assets/products/lathe/bgh-series-lathe.jpg', 750, 355, 85, 28);
replaceBadge('assets/products/lathe/bgh-series-lathe.jpg', 305, 448, 50, 25);

// 11. Double Column PLC Bandsaw
replaceBadge('assets/products/bandsaw/double-column-plc-bandsaw.jpg', 198, 218, 105, 34);
replaceBadge('assets/products/bandsaw/double-column-plc-bandsaw.jpg', 255, 518, 95, 34);

// 12. BDH 280P Bandsaw
replaceBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 555, 308, 95, 30);
replaceBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 555, 502, 72, 26);
replaceBadge('assets/products/bandsaw/bdh-280p-bandsaw.jpg', 775, 572, 65, 25);

// 13. BSG Manual Surface Grinder
replaceBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 125, 592, 70, 25);
replaceBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 415, 465, 68, 24);
replaceBadge('assets/products/grinding/bsg-manual-surface-grinder.jpg', 685, 650, 138, 48);

// 14. Pan Box Folding Machine
replaceBadge('assets/products/sheet-metal/pan-box-folding-machine.jpg', 338, 422, 80, 28);
replaceBadge('assets/products/sheet-metal/pan-box-folding-machine.jpg', 682, 405, 42, 20);

// 15. Clean Educational Badges & Replace Machine Badges
cleanTurretMilling();
replaceBadge('assets/products/milling/vertical-turret-milling.jpg', 334, 100, 38, 20);
replaceBadge('assets/products/milling/vertical-turret-milling.jpg', 610, 86, 32, 16);

cleanSlottingMachine();
replaceBadge('assets/products/specialized/bhs-slotting-machine.jpg', 468, 30, 25, 18);
replaceBadge('assets/products/specialized/bhs-slotting-machine.jpg', 568, 438, 30, 24);

console.log('--- ALL MACHINE BADGES SUCCESSFULLY UPDATED WITH NAM! ---');
