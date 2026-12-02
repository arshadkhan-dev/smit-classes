// call back function: A function that is passed as an arguement to another function, receiving function call it.

// function greet(name, callback) {
//   console.log(`hello ${name}`);
//   callback();
// }

// function sayWelcome() {
//   console.log("Welcome to JS");
// }

// greet("Arshad Khan", sayWelcome);

// Using an arrow function as a callback
// function calculate(a, b, operation) {
//   return operation(a, b);
// }

// const result = calculate(5, 10, (x, y) => x + y);
// console.log(result);

// Higher order function: A function that take another function as an arguement, return a function or does both

// Accepting a function
// function operate(operation, a, b) {
//   return operation(a, b);
// }

// function multiply(x, y) {
//   return x * y;
// }

// console.log(operate(multiply, 4, 5));

// returning a function

// function createGreater() {
//   return function (name) {
//     return `Hello ${name}`;
//   };
// }

// const great = createGreater();

// console.log(great("Ahmad"));

// pure function: it follows two rules
//  1) give same input, return the same output
// 2) it does not cause observable side effects outside the function

// function calculateTotal(price, quantity) {
//   return price * quantity;
// }

// console.log(calculateTotal(200, 3));
// console.log(calculateTotal(200, 3));

// function  with side effect

// let balance = 1000;
// function withdraw(amount) {
//   balance = balance - amount;
//   return balance;
// }

// console.log(withdraw(200));
// console.log(withdraw(200));

// function calculateBalance(balance, amount) {
//   return balance - amount;
// }

// console.log(calculateBalance(1000, 200));

// let newBalance = calculateBalance(1000, 200);
// console.log(newBalance);

// console.log(calculateBalance(1000, 200));

// Local Scope

function showMessage() {
  let message = "Hello guys";
  console.log(message);
}

showMessage();

// console.log(message); reference error

// Lexical scope

const appName = "ShowApp";

function showApp() {
  let version = "1.0";
  function display() {
    console.log(version);
    console.log(appName);
  }

  display();
}

showApp();

// closure: jab inner function apne outer function k varaible ko yaad rakta he chahe outer function execute ho kar finish ho choka ho, is behavior ko closure kehte hain.

function outer() {
  let message = "i am from outer function";

  function inner() {
    console.log(message);
  }
  return inner;
}

let saveFunction = outer();

saveFunction();
