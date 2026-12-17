const path = require('path');
const os = require('os');

// console.log(path.basename(__filename));
// console.log(path.dirname(__filename));
// console.log(path.extname(__filename));

// console.log(path.join(__dirname, 'test', 'hello.html'));
// console.log(path.resolve(__dirname, 'test', 'hello.html'));
// console.log(path.isAbsolute(path.resolve(__dirname, 'test', 'hello.html')));
// console.log(path.parse(__filename));
// console.log(path.format(path.parse(__filename)));
// console.log(path.relative(__dirname, path.resolve(__dirname, 'test', 'hello.html')));



// console.log(os.homedir());
// console.log(os.tmpdir());
// console.log(os.platform());
// console.log(os.type());
// console.log(os.release());

// program system information
const platform = os.platform();
const cpuArch = os.arch();
const hostname = os.hostname();
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
const fileName = path.basename(__filename);
const extension = path.extname(__filename);

console.log(platform, cpuArch, hostname, totalMemory, freeMemory, fileName, extension);
