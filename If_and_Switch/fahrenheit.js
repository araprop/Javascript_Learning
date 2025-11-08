//6)	Write a program that accepts temperature in degrees Celsius and 
// converts and outputs it in degrees Fahrenheit.

let celsius = parseFloat(prompt("Enter celsius: "));
let far = (celsius * 9/5) + 32;
alert(
    `${celsius}celsius is ${far}fahrenheit`
);