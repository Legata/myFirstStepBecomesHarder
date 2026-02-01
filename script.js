let num = 266219;
let numStr = num.toString().split('');
let total = numStr.reduce((acc , number) => acc * number, 1)
 
let pow  = total ** 3;

let result = pow.toString().slice(0, 2)

console.log(result)