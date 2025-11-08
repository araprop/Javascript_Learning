// Write a program that prints God bless Kenya. 25 times on the screen using: -
// a)	do…while loop.
// b)	while… loop
// c)	for… loop.
let message = "God bless Kenya";
let count = 1;

while (count <= 25){
    console.log(message);
    count++;

}

for (;count <= 25; count++){
    console.log(message);
}

do{
    console.log(message);
    count++;
}while(count <=25)