// //2)	Write a program that prompts the user for two numbers.
//  The program then prompts the user for the operator 
// (+, - , * , / or %). The user is the given the answer depending 
// on the operator entered. If he enters an invalid operator, 
// he/she should get an error message. See sample dialog below.
// Sample Dialog
// a)	Use the if…else statement
// b)	Use the switch statement

let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let operator = prompt("Enter an operator (+, -, *, /, %):");
let result;

if (isNaN(num1) || isNaN(num2)) {
  alert("Please enter valid numbers!");
} else if (operator === "+") {
  result = num1 + num2;
  alert(`${num1} + ${num2} = ${result}`);
} else if (operator === "-") {
  result = num1 - num2;
  alert(`${num1} - ${num2} = ${result}`);
} else if (operator === "*") {
  result = num1 * num2;
  alert(`${num1} * ${num2} = ${result}`);
} else if (operator === "/") {
  result = num1 / num2;
  alert(`${num1} / ${num2} = ${result}`);
} else if (operator === "%") {
  result = num1 % num2;
  alert(`${num1} % ${num2} = ${result}`);
} else {
  alert("Invalid operator! Please use +, -, *, /, or %.");
}
