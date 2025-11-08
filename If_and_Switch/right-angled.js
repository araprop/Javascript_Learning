//4)	Write a program that computes the area of a right-angled triangle.
let base = parseFloat(prompt("Enter the base: "));
let height = parseFloat(prompt("Enter the  height: "));

if (isNaN(base) || isNaN(height)){
    alert("Enter numerical numbers");
}
else{
    let area = 0.5 * base * height;
    alert(
        `Area of the triangle: ${area}`
    );
}