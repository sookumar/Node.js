// moduel.exports = export
// require = import

const firstModule = require('./first-module')

console.log(firstModule.add(10, 20));


try{

    console.log('Trying to divide by 0');

    let result = firstModule.divide(6,9)

    console.log(result);

}catch(error){
    console.error('💥',error.message)

}

// // module wrapper 
//  (
//     function(exports, require, module, __fileName, __dirName){
//         // your module code goes here
//     }
//  )