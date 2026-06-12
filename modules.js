// console.log(arguments);
// console.log(require('module').wrapper);

// module.exports
const C = require('./test-module-1');
const calculator1 = new C();
console.log(calculator1.add(2, 5));

// exports
// const calculator2 = require('./test-module-2');
const { add, multiply, divide } = require('./test-module-2');
console.log(multiply(4, 3));

// caching
require('./text-module-3')();
require('./text-module-3')();
require('./text-module-3')();