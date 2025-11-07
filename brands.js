// 1)	Write a program that when run, produces a menu showing beer 
// brands and their prices and then prompts the user enter his/her 
// choice (1,2,3 or 4). The user is then asked how many bottles
//  he/she wants. He is then given the total cost (depending on the 
// cost of the beer chosen) as the output. See sample dialog below. 
// If he/she enters an invalid choice e.g. 8, he/she should get an 
// error message.
// Sample dialog
// a)	Use the if…else statement
// b)	Use the switch statement.

console.log(`Beer brand\tPrice\n
            1) Tusker/t100/=\n
            2) Pilsner/t120/=\n
            3) Smirnoff Ice/t140/=\n
            4) White Cap/t90/=\n
`);

var choice = parseInt(prompt("Enter choice 1, 2, 3 and 4"));
var number = parseInt(prompt("How many number of bottles do you want? "));

if (isNaN(choice)){
    console.log("Enter choices given");
}
else if(choice == 1){
    total = number * 100
    console.log(`${number} of tusker will cost you Kshs. ${total}`);
}
else if(choice == 2){
    total = number * 120
    console.log(`${number} of Pilsner will cost you Kshs. ${total}`);
}
else if(choice == 3){
    total = number * 140
    console.log(`${number} of tusker will cost you Kshs. ${total}`);
}
else if(choice == 5){
    total = number * 90
    console.log(`${number} of tusker will cost you Kshs. ${total}`);
}
else{
    console.log("Invalid choices")
}
