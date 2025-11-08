//11)	Write a program that accepts a number and 
// then outputs it’s square, cube, square root and 
// cube root.

var num = parseInt(prompt("Enter a number: "));
var square = num * num;
var cube = num * num * num;
alert(
    `${num}: ${square}: ${cube}`
)
