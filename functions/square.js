// Simple Function with No Parameters

// Write a program that defines a function showSquaresAndCubes() 
// which prints all numbers from 2 to 10 together 
// with their squares and cubes.

function showSquaresAndCubes(){
    a = 1;
    alert("Number\tSquare\tCube");
    for (; a <= 10; a++){
        square = a * a;
        cube = a * a * a;
        alert(`Number: ${a}\nSquare: ${square}\nCube: ${cube}`)
    }
}

showSquaresAndCubes()