// Write a function sumOfList(numbers) that takes an array of integers and returns the sum.
// In your main program, prompt the user to enter numbers (separated by spaces). When the user enters 0, stop reading and display the total sum.

function sumOfList() {
    let numbers = [];
    let sum = 0;

    while (true) {
        let num = parseInt(prompt("Enter a number (0 to stop):"));

        if (num === 0) {
            break; // stop when user enters 0
        }

        numbers.push(num);
        sum += num;
    }

    alert(`Numbers entered: ${numbers.join(", ")}\nTotal sum: ${sum}`);
    return sum;
}

// Call the function
sumOfList();
