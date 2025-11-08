// 5)	Write a program that displays all numbers divisible
//  by 8 between 1 and 200 using
// a)	do…while loop               
// b)	for… loop

var num = 1;
for(;num <= 200; num++){
    if (num % 8 === 0){
        alert(`${num}`)
    }
}

// var num = 1;
// do{
    
//     if (num % 8 === 0){
//         alert(`${num}`)
//     }
// } while (num <= 200)
