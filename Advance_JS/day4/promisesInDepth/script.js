// Promises: represent the eventual result of an asynchronous operation. It has three state:
// 1) pendding: operation is in progress
// 2) fulfilled: operation completed successflly
// 3) rejected: operation failed

// const mypromise = new Promise((resolve, reject) => {
//   const success = true;
//   if (success) {
//     resolve("Data received");
//   } else {
//     reject("something went wrong");
//   }
// });

// mypromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("Operaion ended");
//   });

// Promise chaining

// Promise.resolve(10)
//   .then((number) => {
//     return number * 2;
//   })
//   .then((number) => {
//     return number + 5;
//   })
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//   Promise error handling

// const data = new Promise((resolve, reject) => {
//   let success = false;
//   if (success) {
//     resolve("Data loaded");
//   } else {
//     reject("Server error");
//   }
// });

// data
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("Request completed");
//   });

//   Promise.all(): waits for all promises to filfull, if any input promise reject, the returned promise rejects.

// const p1 = Promise.resolve("User");
// const p2 = Promise.resolve("Products");
// const p3 = Promise.resolve("Orders");

// Promise.all([p1, p2, p3])
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//   Async & Await: cleaner way to handle promises

// async and await allow us to write promise-based asynchronous code in a more readable style.

// async always return a Promise

// async function getMessage() {
//   return "Hello World";
// }

// getMessage()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// await: await pauses execution inside the async function until the promise settles. It does not block eht entire javaScript thread.

// function getUser() {
//   return new Promise((resolve) =>
//     setTimeout(() => {
//       resolve("Ali");
//     }, 2000),
//   );
// }
// async function showUser(params) {
//   console.log("Loading....");
//   const user = await getUser();
//   console.log(user);
// }

// showUser();

// Error handling with try ..... catch

// function getData() {
//   return Promise.reject("Unable to load data");
// }

// async function loadData() {
//   try {
//     const result = await getData();
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }

// loadData();

// Fetch API

// async function getUser() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     if (!response.ok) {
//       throw new Error("Failed to fetch users");
//     }
//     const users = await response.json();
//     console.log(users);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getUser();
