// Tax Calculator Function

// Write a function calculateTax(grossPay) that:

// Determines tax based on the following:

// > 40000 → 30%
// >=30000 and <40000 → 25%
// >=20000 and <30000 → 15%
// >=10000 and <20000 → 10%
// Below 10000 → 0%

function calculateTax(grossPay){
    if (grossPay > 40000){
        tax_rate = 0.3
    }
    else if (grossPay>=30000 && grossPay < 40000){
        tax_rate = 0.25;
    }
    else if(grossPay >= 20000 && grossPay < 30000){
        tax_rate = 0.15;
    }
    else if(grossPay >= 10000 && grossPay < 20000){
        tax_rate = 0.1;
    }
    else{
        return "You are not being taxes";
    }
    let tax_amount = grossPay * tax_rate;
    let net_pay = grossPay - tax_amount;
    return tax_amount, net_pay;
}