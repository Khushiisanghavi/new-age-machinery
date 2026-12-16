const { execSync } = require('child_process');

const crops = [
  { name: 'bolt_head', src: 'assets/products/drilling/bolt-threading-machine.jpg', box: '150x60+110+90' },
  { name: 'press_crown', src: 'assets/products/press/h-type-hydraulic-press.jpg', box: '150x60+420+75' },
  { name: 'radial_left_head', src: 'assets/products/drilling/hrd-radial-drill.jpg', box: '100x60+220+150' },
  { name: 'pipe_bend_door', src: 'assets/products/sheet-metal/ncb-pipe-bending.jpg', box: '120x60+370+260' },
  { name: 'pan_box_beam', src: 'assets/products/sheet-metal/pan-box-folding-machine.jpg', box: '120x60+310+240' }
];

for (const c of crops) {
  try {
    execSync(`convert "${c.src}" -crop ${c.box} "assets/logo/${c.name}.png"`);
    console.log(`Created assets/logo/${c.name}.png`);
  } catch (e) {
    console.error(e.message);
  }
}
