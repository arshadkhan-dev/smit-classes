// BOM: browser object model

// window
// window is the global object of browser
// DOM is accessible through window.document
// the window object represents the browser window or tab in which your web page is running

// console.log(window);
// console.log(window.document);
// console.log(window.history);
// console.log(window.navigator);
// console.log(window.innerWidth);

// alert(): display a message to the user
// window.alert("hello world");
// alert("hello world");

// confirm(): display a dialog with OK and Cancel options. it returns a boolean

// const result = confirm("Are you sure, you want to delete this file");

// console.log(result);

// real world example
// let isConfirmed = confirm("Do you want to delete this account?");
// if (isConfirmed === true) {
//   console.log("account deletion confirmed");
// } else {
//   console.log("Deletion canceled");
// }

// prompt(): ask the user to enter some text

// let username = prompt("enter your name");
// console.log(username);
// it returns the entered string null if the user cancels

// location: working with the current url

// console.log(location.href);
// console.log(location.hostname);
// console.log(location.pathname);
// console.log(location.protocol);
// console.log(location.search);

// Navigate to another page
// location.href = "https://www.google.com";

// reload the current page

// location.reload();

// History

// 1)  go back
// 2) go forward
// 3) move specific number of steps
// 4) check history length

// history.back;
// history.forward;
// history.go(-2);
// console.log(history.length);

// navigator  browser and device information

// console.log(navigator.onLine);
// console.log(navigator.language);

// async function copyText() {
//   await navigator.clipboard.writeText("hello javaScript");
//   console.log("Text copied");
// }

// copyText();

// screen: this object provides information about the user's screen

// console.log(screen.width);
// console.log(screen.height);
// console.log(screen.availHeight);
// console.log(screen.availWidth);

// set time out
// console.log("hello");

// setTimeout(() => {
//   console.log("welcome");
// }, 2000);

// console.log("hello 2");

let count = 0;
const Timer = setInterval(() => {
  count++;
  console.log(count);
  if (count === 5) {
    clearInterval(Timer);
  }
}, 1000);
