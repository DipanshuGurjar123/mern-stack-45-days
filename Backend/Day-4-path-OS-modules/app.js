const path = require('path');

console.log(path.basename(__filename));
console.log(path.dirname(__filename));
console.log(path.extname(__filename));

console.log(path.join(__dirname, 'test', 'hello.html'));
console.log(path.resolve(__dirname, 'test', 'hello.html'));
console.log(path.isAbsolute(path.resolve(__dirname, 'test', 'hello.html')));
console.log(path.parse(__filename));
console.log(path.format(path.parse(__filename)));
console.log(path.relative(__dirname, path.resolve(__dirname, 'test', 'hello.html')));
