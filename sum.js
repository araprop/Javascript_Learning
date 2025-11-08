//1	Write a program that accepts 
// three numbers and computes their sum, 
// product and average. 

let num1 = parseInt(prompt("Enter num1: "));
let num2 = parseInt(prompt("Enter num2: "));
let num3 = parseInt(prompt("Enter num3: "));

let sum = num1+num2+num3;
let product = num1*num2*num3;
let average = sum / 2;

alert(
    `Sum = ${sum}` + 
    `Product = ${product}` +
    `Average = ${average}`
);
