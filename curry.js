// function addNumbers(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }

const addNumbers = (a) => (b) => (c) => a + b + c;

let result = addNumbers(5)(2)(3);
console.log(result);

// Real life example

/**
 
 function sendAutoEmail(to) {
  return function (subject) {
    return function (body) {
      return `Sending Email to ${to} with subject ${subject}: ${body}`;
    };
  };
} 

 */

// Using Arrow function

const sendAutoEmail = (to) => (subject) => (body) =>
  `Sending Email to ${to} with subject ${subject}: ${body}`;

let step1 = sendAutoEmail("abhi@gmail.com");
let step2 = step1("Your Order Confirmation");
let message = step2("Hey Abhishek, We have Shipped your order Succesfully");

console.log(message);
