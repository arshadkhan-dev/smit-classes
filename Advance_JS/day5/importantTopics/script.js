// nullish coalescing operator

// let role = null;
// let result = role ?? "Guest";
// console.log(result);
// let role = undefined;
// let result = role ?? "Guest";
// console.log(result);
// let role = "";
// let result = role ?? "Guest";
// console.log(result);
// let role = false;
// let result = role ?? "Guest";
// console.log(result);
// let role = 0;
// let result = role ?? "Guest";
// console.log(result);

// First class function
// 1) Store function in a variable
// 2) Pass function as arguement
// 3) Return functions from other functions
// 4) Store functions in objects and arrays

// const greet = function () {
//   console.log("Hello Students");
// };

// greet();

// Recursive Function

// Cases
// Base case
// recursive function

// function countDown(num) {
//   if (num === 0) {
//     console.log("Finished");
//     return;
//   }
//   console.log(num);
//   countDown(num - 1);
// }

// countDown(5);

// factorail

// Hoisting: Hoisting describes JavaScript's behavior of processing declaration before executing code within their scope.

// var, let , const

// console.log(a);

// var a = 10;

// console.log(b); reference error
// let b = 20;

// let and const are hoisted too, but they cannot be accessed before their declaraions are initialized.

// temporal dead zone: time period in which a reference error occurs

// greet();

// function greet() {
//   console.log("Hello");
// }
// Function declaration can be called before their declaration in the same scope.

// Execution Context: An execution context is the enviroment in which javascript code is evaluated and executed.

// 1) creationn phase
// 2) execution phase

// Global Execution Context: default execution context, created when javaScript code starts running.

// Function Execution Context: A function execution context is created whenever a function is invoked.

// call stack: The call stack data structure that tracks function execution . It follows LIFO(Last In, First Out)

// this keyword

// Object Method (Implicit Binding)

// const user = {
//   name: "Ahmad",
//   greet: function () {
//     console.log(this.name);
//   },
// };

// user.greet();

// arrow functions do not have their own "this"

// Implicit Binding: implicit binding happens when a regular function is called as an object method. Its "this" refers to the object immediately before the dot.

// const student = {
//   name: "Ali",
//   showName() {
//     console.log(this.name);
//   },
// };

// student.showName();

// Explicit Binding: explicit binding means manually setting the value of "this" using call(), apply() or
// bind().

// call()
// function greet() {
//   console.log(this.name);
// }

// const user = {
//   name: "Ahmad",
// };

// greet.call(user);

// function greet(city, role) {
//   console.log(this.name);
//   console.log(city);
//   console.log(role);
// }

// const user = {
//   name: "Ahmad",
// };

// greet.call(user, "Peshawar", "Developer");

// apply()

// function greet(city, role) {
//   console.log(this.name);
//   console.log(city);
//   console.log(role);
// }

// const user = {
//   name: "Ahmad",
// };

// greet.apply(user, ["peshawar", "developer"]);

// bind(): returns a new function with a fixed "this" value. it does not execute the function immediatly

function greet(city, role) {
  console.log(this.name);
  console.log(city);
  console.log(role);
}

const user = {
  name: "Ahmad",
};

let newFunction = greet.bind(user, "peshawar", "developer");

newFunction();
