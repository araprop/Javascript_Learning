// 3)	Write a program that computes the sum of the 
// squares of the first 15 positive integers and display 
// the results using
// a)	while… loop.               
// b)	for… loop.

var num = 1;
var sum = 0;
for(;num < 16; num++){
    square = num * num;
    sum+=square
}
alert(
    `${square}\n${sum}`
)