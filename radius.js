//2)	Write a program that accepts the 
// radius of a circle and 
// computes both it’s area and circumference.

let radius = parseFloat(prompt("Enter the radius: "));

if (isNaN(radius)){
    alert("Please enter a valid numeric number");
}
else{
    let area = 3.14 * radius * radius;

    let circumference = 2 * 3.14 * radius;

    alert(
        `Area of circle: ${area}\n` + 
        `Circumference of circle: ${circumference}\n`
    )
}