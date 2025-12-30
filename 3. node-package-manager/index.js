const lodash = require ('lodash');

const names = ['sangam', 'suraj', 'kallu', 'bhalu']

const capitalize = lodash.map(names, lodash.toUpper);

console.log(capitalize);