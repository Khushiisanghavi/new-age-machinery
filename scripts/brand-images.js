const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("Checking ImageMagick...");
const version = execSync('convert -version', { encoding: 'utf8' }).split('\n')[0];
console.log(version);
