function delayFn(time) {
  const p = new Promise((resolve) => {
    setTimeout(() => {
      console.log("inside timeout");
      resolve("DONE");
    }, time);
  });

  console.log("promise immediately:", p);
  return p;
}

async function delayGreet(name) {
  const promise = delayFn(2000);
  console.log("after calling delayFn:", promise);

  promise.then(value => {
    console.log("promise resolved with:", value);
    console.log("promise after resolve:", promise);
  });

  console.log(name);
}

delayGreet("suraj");
