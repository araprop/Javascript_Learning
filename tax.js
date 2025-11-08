// //3)	Write a program using the tax information below: -
// Gross Pay                  	      Tax Rate
// Over 40,000			30%
// >= 30,000 but below 40,000	25%
// >=20,000 but below 30,000	15%
// >=10,000 but below 20,000	10%
// Below 10,000			no tax.
// Write a program that accepts the gross pay and computes both the tax amount and the net pay. (Assume the net pay is gross pay – tax amount)

var gross_pay = parseInt(prompt("Enter your salary: "));

if(isNaN(gross_pay) || gross_pay < 0){
    console.log("Wrong")
}
else if(gross_pay > 40000){
    tax_rate = 0.3;
}
else if(gross_pay >= 30000 && gross_pay < 40000){
    tax_rate = 0.25
}
else if(gross_pay >= 20000 && gross_pay < 30000){
    tax_rate = 0.15;
}
else if (gross_pay >= 10000 && gross_pay < 20000){
    tax_rate = 0.1
}
else if ( gross_pay < 10000 && gross_pay >= 0){
    console.log("No tax");
}
else{
    console.log("Enter the correct figure");
}

tax_amount = gross_pay * tax_rate;
net_pay = gross_pay - tax_amount;

alert(
    `Gross pay: ${gross_pay}\n
    Tax Rate: ${tax_rate * 100}% \n
    Tax amount: ${tax_amount} \n
    Net_pay: ${net_pay}
    `
)