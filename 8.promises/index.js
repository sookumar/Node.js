function delayFn(time){
    return new Promise((resolve)=> setTimeout(resolve,time))
}

console.log('Promis lecture start');

delayFn(2000).then(()=> console.log('After 2 seconds promise resolved'));

console.log('end');


function divideFn (num1,num2){
    return new Promise((resolve,reject)=>{
        if(num2===0){
            reject('Can not perform division by 0')
        }
        else{
            resolve(num1/num2);
        }
    })
}
const promise= divideFn(20,0).then(result => console.log(result)).catch(error => console.log(error));
console.log(promise);
