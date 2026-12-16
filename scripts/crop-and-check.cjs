const { execSync } = require('child_process');

const crops = [
  { name: 'hsg_base', src: 'assets/products/grinding/hsg-surface-grinder.jpg', box: '200x80+240+385' },
  { name: 'hst_lathe_base', src: 'assets/products/lathe/hst-series-lathe.jpg', box: '200x60+340+340' },
  { name: 'bgh_lathe_tail', src: 'assets/products/lathe/bgh-lathe-machine.jpg', box: '150x60+720+195' },
  { name: 'double_bandsaw_casing', src: 'assets/products/bandsaw/double-column-plc-bandsaw.jpg', box: '150x60+180+190' },
  { name: 'double_bandsaw_console', src: 'assets/products/bandsaw/double-column-plc-bandsaw.jpg', box: '150x60+230+305' },
  { name: 'bdh280_casing', src: 'assets/products/bandsaw/bdh-280p-bandsaw.jpg', box: '150x60+510+170' },
  { name: 'bdh280_console', src: 'assets/products/bandsaw/bdh-280p-bandsaw.jpg', box: '150x60+500+295' },
  { name: 'bdh280_base', src: 'assets/products/bandsaw/bdh-280p-bandsaw.jpg', box: '150x60+700+335' },
  { name: 'bsg_grinder_right', src: 'assets/products/grinding/bsg-manual-surface-grinder.jpg', box: '160x70+620+380' }
];

for (const c of crops) {
  execSync(`convert "${c.src}" -crop ${c.box} "assets/logo/${c.name}.png"`);
  console.log(`Created assets/logo/${c.name}.png`);
}
