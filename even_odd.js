//1)	Write a program that accepts an integer 
// and checks whether it is even or odd and then 
// prints an appropriate message.

var number = parseInt(prompt("Enter a number"));
if (number % 2 === 0){
    alert(
        `${number} is even`
    )
}
else{
    alert(`${number} is odd`);
}