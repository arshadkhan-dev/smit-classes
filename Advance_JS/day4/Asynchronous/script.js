// synchronous & asynchronous

// console.log("first");
// console.log("second");
// console.log("third");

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

fetch("https://dummyjson.com/carts")
  .then((result) => {
    return result.json();
  })
  .then((data) => {
    console.log(data);
  });

//   async & await
