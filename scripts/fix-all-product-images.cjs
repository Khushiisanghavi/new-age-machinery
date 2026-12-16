const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const CLEAN_HEADER_REF = 'assets/products/drilling/ed-pillar-drill.jpg';

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
  } catch (err) {
    console.error('Error executing:', cmd);
    if (err.stderr) console.error(err.stderr.toString());
    throw err;
  }
}

function compositeOver(targetImg, overlayImg, x, y) {
  const tmpOut = `/tmp/comp_${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`;
  run(`convert "${targetImg}" "${overlayImg}" -geometry +${x}+${y} -composite "${tmpOut}"`);
  fs.copyFileSync(tmpOut, targetImg);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

function applyBadge(imagePath, x, y, w, h) {
  if (!fs.existsSync(imagePath)) return;
  const badgeFile = `/tmp/nam_${w}_${h}.png`;
  run(`convert assets/logo/nam-badge.png -resize ${w}x${h}\\! "${badgeFile}"`);
  compositeOver(imagePath, badgeFile, x, y);
  console.log(`✓ Placed NAM badge on ${imagePath} at +${x}+${y} (${w}x${h})`);
}

function fillRect(imagePath, color, x1, y1, x2, y2) {
  if (!fs.existsSync(imagePath)) return;
  const tmpOut = `/tmp/fill_${Date.now()}.jpg`;
  run(`convert "${imagePath}" -fill "${color}" -draw "rectangle ${x1},${y1} ${x2},${y2}" "${tmpOut}"`);
  fs.copyFileSync(tmpOut, imagePath);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

function cloneRegion(srcImg, srcW, srcH, srcX, srcY, dstImg, dstX, dstY, resizeW, resizeH) {
  const patch = `/tmp/patch_${Date.now()}_${Math.random().toString(36).slice(2)}.png`;
  let resizeCmd = resizeW && resizeH ? `-resize ${resizeW}x${resizeH}\\!` : '';
  run(`convert "${srcImg}" -crop ${srcW}x${srcH}+${srcX}+${srcY} +repage ${resizeCmd} "${patch}"`);
  compositeOver(dstImg, patch, dstX, dstY);
  try { fs.unlinkSync(patch); } catch (e) {}
}

console.log('=== FIXING ALL REMAINING BHAVYA LOGOS & CLEANUP ===');

// 1. Double Column PLC Bandsaw:
// - Cover huge BHAVYA logo on upper-left white casing (x=185..282, y=125..154) with crisp NAM badge
// - Clone clean off-white casing from x=145..178 over the two stacked duplicate NAM badges (x=182..307, y=195..252)
// - Cleanly re-apply NAM badge on blue control box
{
  const p = 'assets/products/bandsaw/double-column-plc-bandsaw.jpg';
  cloneRegion(p, 32, 57, 146, 195, p, 182, 195, 126, 57);
  // Restore tiny dark edge at bottom if needed and cover any remaining trace
  applyBadge(p, 182, 122, 106, 34);
  applyBadge(p, 237, 307, 94, 36);
  console.log('✓ Cleaned & branded double-column-plc-bandsaw.jpg');
}

// 2. Pneumatic Power Press:
// - Cover BHAVYA nameplate on center ram (x=495..530, y=250..286)
{
  const p = 'assets/products/press/pneumatic-power-press.jpg';
  applyBadge(p, 494, 250, 40, 26);
  console.log('✓ Replaced BHAVYA plate on pneumatic-power-press.jpg');
}

// 3. Cylindrical Grinder BMTU & duplicate:
// - Expand small NAM badge on right side (+702+350, 56x24) so "BHAVYA" underneath is 100% covered
for (const p of ['assets/products/grinding/cylindrical-grinder-bmtu.jpg', 'assets/products/grinding/cylindrical-grinder.jpg']) {
  applyBadge(p, 702, 350, 56, 25);
  console.log(`✓ Covered BHAVYA header cleanly on ${p}`);
}

// 4. HSG Surface Grinder:
// - Clone clean grey metal from x=648..672 over tiny BHAVYA spec sticker at x=674..698, y=353..376
{
  const p = 'assets/products/grinding/hsg-surface-grinder.jpg';
  cloneRegion(p, 24, 24, 648, 353, p, 673, 353);
  console.log('✓ Removed tiny side plate on hsg-surface-grinder.jpg');
}

// 5. BDH 280P Bandsaw:
// - Fill pure white over 2 stray floating NAM logos in bottom margin
// - Clone clean blue machine lip/frame from x=645..675 over the patchy flat-blue region (x=592..648, y=300..344)
// - Clone clean blue console gradient from x=492..508 across x=508..592 and place ONE crisp NAM badge on console
{
  const p = 'assets/products/bandsaw/bdh-280p-bandsaw.jpg';
  fillRect(p, '#FFFFFF', 530, 480, 650, 545);
  fillRect(p, '#FFFFFF', 755, 555, 865, 600);
  cloneRegion(p, 30, 43, 646, 302, p, 591, 302, 57, 43);
  cloneRegion(p, 16, 43, 492, 302, p, 508, 302, 83, 43);
  applyBadge(p, 505, 305, 84, 26);
  console.log('✓ Cleaned bdh-280p-bandsaw.jpg');
}

// 6. HRD Radial Drill:
// - Reconstruct bottom-right quadrant of left handwheel (center ~258,271) by mirroring bottom-left quadrant (232..258, 270..296)
// - Fill clean grey/blue panel from above (285..302, 245..268) onto right side of stray box (285..302, 270..295)
// - Fill pure white over stray badge on the right (720..770, 268..296)
{
  const p = 'assets/products/drilling/hrd-radial-drill.jpg';
  // Mirror left bottom quadrant horizontally for right bottom quadrant of wheel
  const wheelPatch = `/tmp/wheel_mirror.png`;
  run(`convert "${p}" -crop 27x27+231+270 +repage -flop "${wheelPatch}"`);
  compositeOver(p, wheelPatch, 258, 270);
  try { fs.unlinkSync(wheelPatch); } catch (e) {}
  // Fill area to the right of handwheel (284..301, 269..295) with vertical strip from 284..301, 242..268
  cloneRegion(p, 18, 26, 284, 242, p, 284, 269, 18, 27);
  // Remove stray floating badge on the right machine
  fillRect(p, '#FFFFFF', 720, 268, 770, 296);
  console.log('✓ Cleaned handwheel and stray badge on hrd-radial-drill.jpg');
}

// 7. BGH Lathe Machine & duplicate:
// - Reconstruct right leadscrew/feedrod covered by stray badge (x=748..838, y=353..384)
// - Clone clean leadscrew from x=698..748 onto x=748..818 and fill white x=818..840
for (const p of ['assets/products/lathe/bgh-lathe-machine.jpg', 'assets/products/lathe/bgh-series-lathe.jpg']) {
  cloneRegion(p, 50, 31, 698, 353, p, 748, 353);
  cloneRegion(p, 24, 31, 710, 353, p, 796, 353);
  fillRect(p, '#FFFFFF', 819, 352, 842, 386);
  console.log(`✓ Restored leadscrew and removed stray badge on ${p}`);
}

// 8. Vertical Turret Milling:
// - Restore top-left gear background (x=15..192, y=15..206) from ed-pillar-drill.jpg
// - Clean white area under left gear edge (x=15..112, y=206..225)
// - Remove floating side badges extending into grey gears (x=344..374, y=98..122 and x=556..568, y=50..69)
// - Cleanly place single badge inside right blue overarm
{
  const p = 'assets/products/milling/vertical-turret-milling.jpg';
  cloneRegion(CLEAN_HEADER_REF, 178, 191, 15, 15, p, 15, 15);
  fillRect(p, '#FFFFFF', 15, 206, 114, 224);
  // Restore gear pixels around SM-1 HV stray badge (right of blue head, x=344..375, y=98..122)
  cloneRegion(CLEAN_HEADER_REF, 32, 24, 344, 98, p, 344, 98);
  // Restore blue + gear area on SM-1 HV blue head edge if clipped, and clean right overarm tip (556..588, 50..69)
  cloneRegion(CLEAN_HEADER_REF, 16, 20, 555, 50, p, 555, 50);
  cloneRegion(p, 16, 20, 588, 50, p, 571, 50);
  // Keep clean NAM badge on SM-1 HV upper head and right overarm
  applyBadge(p, 308, 60, 34, 18);
  applyBadge(p, 608, 86, 36, 16);
  console.log('✓ Restored gear background & cleaned badges on vertical-turret-milling.jpg');
}

// 9. BHS Slotting Machine:
// - Erase "Ideal For Educational Institute" cloud badge (x=185..325, y=220..370)
// - Erase stray bottom-right badge (x=562..605, y=434..468)
// - Restore grey gears on top-left & top-right of ram (x=422..453, y=15..40 and x=469..500, y=26..52)
{
  const p = 'assets/products/specialized/bhs-slotting-machine.jpg';
  fillRect(p, '#FFFFFF', 180, 220, 330, 375);
  fillRect(p, '#FFFFFF', 562, 434, 608, 468);
  cloneRegion(CLEAN_HEADER_REF, 31, 25, 422, 15, p, 422, 15);
  cloneRegion(CLEAN_HEADER_REF, 31, 26, 469, 26, p, 469, 26);
  console.log('✓ Removed educational badge & stray marks on bhs-slotting-machine.jpg');
}

// 10. Pan Box Folding Machine:
// - Erase bottom stray badge (x=336..422, y=419..453) and redraw clean black rod line
// - Restore right blue leg & white background (x=681..725, y=403..427) from y=380..404 above it
{
  const p = 'assets/products/sheet-metal/pan-box-folding-machine.jpg';
  fillRect(p, '#FFFFFF', 336, 419, 422, 453);
  const tmpOut = `/tmp/pan_line.jpg`;
  run(`convert "${p}" -stroke "#1d1d1d" -strokewidth 4 -draw "line 324,385 348,437 line 348,437 422,437" "${tmpOut}"`);
  fs.copyFileSync(tmpOut, p);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
  cloneRegion(p, 44, 24, 681, 379, p, 681, 403);
  console.log('✓ Cleaned stray bottom badges on pan-box-folding-machine.jpg');
}

// 11. NCS Shearing Machine:
// - Replace messy navy/white rectangle (x=368..558, y=184..258) by cloning clean navy metal from x=560..750
{
  const p = 'assets/products/sheet-metal/ncs-shearing-machine.jpg';
  cloneRegion(p, 190, 74, 560, 184, p, 368, 184);
  applyBadge(p, 398, 120, 132, 38);
  console.log('✓ Cleaned navy front panel on ncs-shearing-machine.jpg');
}

// 12. NCB Pipe Bending:
// - Erase bottom stray badge (x=384..458, y=444..480)
// - Clean taped QR mark on right door (x=598..658, y=327..347) from door beige above/below
{
  const p = 'assets/products/sheet-metal/ncb-pipe-bending.jpg';
  fillRect(p, '#FFFFFF', 384, 444, 458, 480);
  cloneRegion(p, 60, 20, 598, 352, p, 598, 327);
  console.log('✓ Cleaned ncb-pipe-bending.jpg');
}

// 13. BSG Manual Surface Grinder:
// - Erase stray bottom-center and bottom-left badges
// - Slightly widen the 3 machine NAM badges so zero original edge/TM peeks out
{
  const p = 'assets/products/grinding/bsg-manual-surface-grinder.jpg';
  fillRect(p, '#FFFFFF', 410, 460, 488, 495);
  fillRect(p, '#FFFFFF', 120, 585, 200, 600);
  applyBadge(p, 113, 354, 68, 25);
  applyBadge(p, 380, 279, 68, 24);
  applyBadge(p, 624, 386, 144, 48);
  console.log('✓ Cleaned bsg-manual-surface-grinder.jpg');
}

// 14. H-Type Hydraulic Press:
// - Remove left-pillar stray badge (x=316..368, y=180..206)
// - Remove center-beam stray badge (x=453..540, y=139..173) by painting clean beam blue & aligned stripes
// - Slightly enlarge top crown badge to cover tiny grey corner
// - Cover small bar above right QR sticker
{
  const p = 'assets/products/press/h-type-hydraulic-press.jpg';
  cloneRegion(CLEAN_HEADER_REF, 28, 26, 342, 180, p, 342, 180);
  cloneRegion(p, 26, 26, 316, 208, p, 316, 180);
  const tmpOut = `/tmp/hpress_fix.jpg`;
  run(`convert "${p}" -fill "#0272c7" -draw "rectangle 453,139 540,173" -fill "#dce1e7" -draw "polygon 452,143 541,152 541,156 452,147" -draw "polygon 452,150 541,159 541,163 452,154" -fill "#0272c7" -draw "rectangle 568,125 618,136" "${tmpOut}"`);
  fs.copyFileSync(tmpOut, p);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
  applyBadge(p, 420, 82, 84, 35);
  console.log('✓ Cleaned h-type-hydraulic-press.jpg');
}

// 15. HST Series Lathe:
// - Erase 2 cut-off badges at bottom edge
// - Restore top-right area above/right of "Induction Hardened bed" and place sleek watermark cleanly at +792+5
{
  const p = 'assets/products/lathe/hst-series-lathe.jpg';
  fillRect(p, '#FFFFFF', 368, 565, 530, 600);
  fillRect(p, '#FFFFFF', 698, 565, 785, 600);
  // Restore gear header above y=45 (762..905, 14..45) and to the right of text (829..905, 45..58)
  cloneRegion(CLEAN_HEADER_REF, 143, 31, 762, 14, p, 762, 14);
  cloneRegion(CLEAN_HEADER_REF, 76, 13, 829, 45, p, 829, 45);
  // Fill clean white box pixels for top edge of "bed" label (762..828, 46..54) without touching letters
  fillRect(p, '#FFFFFF', 762, 46, 828, 50);
  const wm = `/tmp/wm_120_35.png`;
  run(`convert assets/logo/nam-badge.png -resize 120x35\\! "${wm}"`);
  compositeOver(p, wm, 790, 5);
  try { fs.unlinkSync(wm); } catch (e) {}
  console.log('✓ Cleaned hst-series-lathe.jpg');
}

// 16. S380 Saw Blade Sharpener (856x556) & duplicate:
// - Restore right-edge gear header from scaled ed-pillar-drill.jpg (856x556) and place 125x37 watermark cleanly at +718+12
{
  const scaledRef = `/tmp/scaled_ref_856.jpg`;
  run(`convert "${CLEAN_HEADER_REF}" -resize 856x556\\! "${scaledRef}"`);
  const wm125 = `/tmp/wm_125_37.png`;
  run(`convert assets/logo/nam-badge.png -resize 125x37\\! "${wm125}"`);
  for (const p of ['assets/products/specialized/saw-blade-sharpener-s380.jpg', 'assets/products/specialized/s380-blade-sharpener.jpg']) {
    if (!fs.existsSync(p)) continue;
    cloneRegion(scaledRef, 100, 50, 756, 10, p, 756, 10);
    compositeOver(p, wm125, 718, 12);
    console.log(`✓ Fixed right-edge watermark on ${p}`);
  }
  try { fs.unlinkSync(scaledRef); fs.unlinkSync(wm125); } catch (e) {}
}

// 17. All Geared Lathe (1200x896):
// - Erase floating middle-sky watermark (760..910, 10..65) and place 160x48 watermark cleanly in top-right (+1016+20)
{
  const p = 'assets/products/lathe/all-geared-lathe.jpg';
  fillRect(p, '#FFFFFF', 755, 10, 915, 70);
  const wm160 = `/tmp/wm_160_48.png`;
  run(`convert assets/logo/nam-badge.png -resize 160x48\\! "${wm160}"`);
  compositeOver(p, wm160, 1016, 20);
  try { fs.unlinkSync(wm160); } catch (e) {}
  console.log('✓ Positioned top-right watermark cleanly on all-geared-lathe.jpg');
}

console.log('=== ALL 17 IMAGE FIXES COMPLETED! ===');
