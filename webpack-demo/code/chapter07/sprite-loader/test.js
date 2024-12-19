var Spritesmith = require('spritesmith');

// Generate our spritesheet
var sprites = ['./loaders/images/dk.jpg', './loaders/images/logo-big.jpg'];
Spritesmith.run({src: sprites}, (err, result) => {
  console.log(result); // Buffer representation of image
  //console.log(result.coordinates); // Object mapping filename to {x, y, width, height} of image
  //console.log(result.properties); // Object with metadata about spritesheet {width, height}
});