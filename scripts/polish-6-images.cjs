const fs = require('fs');
const { execSync } = require('child_process');

const CLEAN_HEADER_REF = 'assets/products/drilling/ed-pillar-drill.jpg';

function run(cmd) {
  return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
}

function compositeOver(targetImg, overlayImg, x, y) {
  const tmpOut = `/tmp/pcomp_${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`;
  run(`convert "${targetImg}" "${overlayImg}" -geometry +${x}+${y} -composite "${tmpOut}"`);
  fs.copyFileSync(tmpOut, targetImg);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

function cloneRegion(srcImg, srcW, srcH, srcX, srcY, dstImg, dstX, dstY, resizeW, resizeH) {
  const patch = `/tmp/ppatch_${Date.now()}_${Math.random().toString(36).slice(2)}.png`;
  let resizeCmd = resizeW && resizeH ? `-resize ${resizeW}x${resizeH}\\!` : '';
  run(`convert "${srcImg}" -crop ${srcW}x${srcH}+${srcX}+${srcY} +repage ${resizeCmd} "${patch}"`);
  compositeOver(dstImg, patch, dstX, dstY);
  try { fs.unlinkSync(patch); } catch (e) {}
}

function fillRect(imagePath, color, x1, y1, x2, y2) {
  const tmpOut = `/tmp/pfill_${Date.now()}.jpg`;
  run(`convert "${imagePath}" -fill "${color}" -draw "rectangle ${x1},${y1} ${x2},${y2}" "${tmpOut}"`);
  fs.copyFileSync(tmpOut, imagePath);
  try { fs.unlinkSync(tmpOut); } catch (e) {}
}

// 1. BDH 280P Bandsaw: clean the blue lip & right side of console
{
  const p = 'assets/products/bandsaw/bdh-280p-bandsaw.jpg';
  cloneRegion(p, 18, 43, 662, 302, p, 591, 302, 60, 43);
  console.log('✓ Polished bdh-280p-bandsaw.jpg');
}

// 2. HRD Radial Drill: mirror clean TOP half of handwheel vertically (-flip) onto bottom half (242..274, 270..298)
{
  const p = 'assets/products/drilling/hrd-radial-drill.jpg';
  const topFlip = `/tmp/hrd_top_flip.png`;
  run(`convert "${p}" -crop 32x28+242+242 +repage -flip "${topFlip}"`);
  compositeOver(p, topFlip, 242, 270);
  try { fs.unlinkSync(topFlip); } catch (e) {}
  // Mirror clean bottom-left outer black rim (230..242, 270..296) horizontally to 274..286
  const rimFlip = `/tmp/hrd_rim_flip.png`;
  run(`convert "${p}" -crop 12x26+230+270 +repage -flop "${rimFlip}"`);
  compositeOver(p, rimFlip, 274, 270);
  try { fs.unlinkSync(rimFlip); } catch (e) {}
  console.log('✓ Polished hrd-radial-drill.jpg');
}

// 3. BGH Lathe Machine & duplicate: extend leadscrew 8px further right to 826
for (const p of ['assets/products/lathe/bgh-lathe-machine.jpg', 'assets/products/lathe/bgh-series-lathe.jpg']) {
  cloneRegion(p, 24, 31, 792, 353, p, 804, 353);
  fillRect(p, '#FFFFFF', 827, 352, 845, 386);
  console.log(`✓ Polished ${p}`);
}

// 4. Vertical Turret Milling: remove leftover milling-table fragment at 114..188, 206..223 and white sliver at 333..345, 99..121
{
  const p = 'assets/products/milling/vertical-turret-milling.jpg';
  fillRect(p, '#FFFFFF', 114, 206, 188, 223);
  cloneRegion(p, 12, 22, 316, 100, p, 333, 99);
  console.log('✓ Polished vertical-turret-milling.jpg');
}

// 5. H-Type Hydraulic Press: fix white strip at 336..344, 180..206 and blend center stripes naturally
{
  const p = 'assets/products/press/h-type-hydraulic-press.jpg';
  cloneRegion(p, 24, 26, 314, 225, p, 316, 180);
  fillRect(p, '#00559b', 339, 180, 344, 206);
  cloneRegion(CLEAN_HEADER_REF, 28, 26, 344, 180, p, 344, 180);
  // Clone actual muted blue+white stripes from left (388..452) and right (541..585) over 453..540
  cloneRegion(p, 44, 34, 408, 136, p, 453, 141);
  cloneRegion(p, 44, 34, 541, 149, p, 496, 145);
  console.log('✓ Polished h-type-hydraulic-press.jpg');
}

// 6. HST Series Lathe: completely clean old top-right watermark edge (762..828, 45..55) while keeping "Induction Hardened bed" crisp
{
  const p = 'assets/products/lathe/hst-series-lathe.jpg';
  cloneRegion(CLEAN_HEADER_REF, 145, 42, 760, 4, p, 760, 4);
  cloneRegion(CLEAN_HEADER_REF, 78, 14, 828, 46, p, 828, 46);
  // Clean pure white strip on the top padding of the "Induction Hardened bed" label (762..826, 46..51)
  fillRect(p, '#FFFFFF', 762, 46, 826, 51);
  // Draw clean ascenders of 'b' (x~789) and 'd' (x~818) if clipped? Check first, or keep y<=50 only!
  // Re-apply 120x35 watermark cleanly above label (y=5..40)
  const wm = `/tmp/wm_120_35.png`;
  run(`convert assets/logo/nam-badge.png -resize 120x35\\! "${wm}"`);
  compositeOver(p, wm, 790, 5);
  try { fs.unlinkSync(wm); } catch (e) {}
  console.log('✓ Polished hst-series-lathe.jpg');
}
