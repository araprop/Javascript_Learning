// Function Calculator

// Create a function calculate(num1, num2, operator) that 
// returns the result based on the operator entered 
// (+, -, *, /, %).
// If the operator is invalid, return an error message.

function calculate(num1, num2, operator){
    if (operator === '/'){
        if (num1 === 0){
            return "Error: Division by zero";
        }
        else{
            return num1 / num2;
        }
        
    }
    else if (operator === '+'){
        return num1 + num2;
    }
    else if(operator === '-'){
        return num1 - num2;
    }
    else if(operator === '*'){
        return num1 * num2;
    }
    else {
        console.log("Enter numeric figures")
    }
}

let result = calculate(10, 3, '%');
alert("Result: "+ result);