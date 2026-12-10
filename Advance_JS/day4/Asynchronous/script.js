// synchronous & asynchronous

// synchronous javaScript
// console.log("first");
// console.log("second");
// console.log("third");

// e.g 2
// console.log("first");

// for (let i = 0; i < 10; i++) {
//   console.log(i);
// }

// console.log("second");

// asynchronous behavior

// console.log("start");

// setTimeout(() => {
//   console.log("Operation completed");
// }, 2000);

// console.log("end");

// call stack

// function first() {
//   second();
//   console.log("first function");
// }

// function second() {
//   third();
//   console.log("second function");
// }

// function third() {
//   console.log("third function");
// }

// first();

// Note: the call stack keeps track of which function is running right now. it works as LIFO (Last In, First Out)

// Web API: Web APIs are tools the browser gives to javascript for slow work. timers, network, requests and DOM events. They are not part of javasript itself.

// Promises: a promise is an object that represents a result that will come in the future success or failure.

// const myPromise = new Promise((resolve, reject) => {
//   let isCourseCompleted = false;
//   if (isCourseCompleted) {
//     resolve("you are lucky");
//   } else {
//     reject("course not completed");
//   }
// });

// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("promise done");
//   });

// let response = fetch("https://dummyjson.com/carts")
//   .then((result) => {
//     return result.json();
//   })
//   .then((data) => {
//     console.log(data);
//   });

// fetch("https://dummyjson.com/carts")
//   .then((result) => {
//     return result.json();
//   })
//   .then((data) => {
//     console.log(data);
//   });

let result = new Promise((res, rej) => {
  let success = true;
  if (success) {
    res("you got success");
  } else {
    rej("you failed, try again");
  }
});

result
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("promise ended");
  });
