// positive/Negative/Zero Function

// Write a function checkNumber(n) that prints:

// "POSITIVE" if number > 0

// "NEGATIVE" if number < 0

// "ZERO" otherwise.

function checkNumber(n){
    if (n % 2 === 0){
        alert(`${n} is positive`)
    }
    else{
        alert(`${n} is negative`);
    }
}
