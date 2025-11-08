// 1)	A program is required that computes the square and cube of all numbers between 2 and 10 and display them using a loop. The output should take the following format.
//       Number      Square          Cube
//            2                4                   8
//            3                9                 27
//           …
//          10            100              1000
//       Write the program using: -
// a)	do…while loop            
// b)	for… loop
var square, num, cube;
for(num = 2; num < 10; num++){
    
    square = num * num;
    cube = num * num * num;
    alert(
    `Number\tSquare\tCube\n\n
    ${num}\t${square}\t${cube}`
)
}

