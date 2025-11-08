//3)	Write a program that 
// accepts the width and length of a 
// rectangle and computes both it’s area and perimeter.

let width = parseFloat(prompt("Enter the width: "));
let length = parseFloat(prompt("Enter the length: "));

if (isNaN(width) || isNaN(height)){
    alert("Enter numerical values");
}
else{
    let area = length * width;
    let perimeter = (length + width) * 2;

    alert(`Area: ${area}\n` +
        `Perimeter: ${perimeter}`
    );
}