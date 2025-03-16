var Spritesmith = require('spritesmith');
var fs = require('fs');
var path = require('path');

// Generate our spritesheet
var sprites = ['./loaders/images/dk.jpg',
  './loaders/images/icon1.png',
  './loaders/images/tkx.png'];
Spritesmith.run({ src: sprites }, (err, result) => {
  console.log(result.image); // Buffer representation of image
  console.log(result.coordinates); // Object mapping filename to {x, y, width, height} of image
  console.log(result.properties); // Object with metadata about spritesheet {width, height}
  fs.writeFileSync(path.join(__dirname, 'dist/sprite.png'), result.image)
});