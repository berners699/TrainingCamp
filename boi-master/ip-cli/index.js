#!/usr/bin/env node

const os = require("os");
//console.log(os.networkInterfaces());
const ip = os.networkInterfaces().WLAN[3].address;
const options = process.argv.slice(2);
if (options[0] === '-v') {
  console.log('v1.0.0');
} else {
  console.log(`your ip is: ${ip}`);
}
