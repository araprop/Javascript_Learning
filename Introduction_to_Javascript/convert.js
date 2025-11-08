//5)	Write a program that accepts measurements in cm and 
// converts them into metres. If someone enters 200 for example, 
// the output should take the form; 200 cm = 2 metres.


var cm = parseFloat(prompt("How many CMs would you like to be converted to M: "));
var m = cm / 100;

alert(
    `${cm}cm to ${m}m`
);
