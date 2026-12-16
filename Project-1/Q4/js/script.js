
let a = +prompt("Enter first number:");
let b = +prompt("Enter second number:");


console.log("Before Swapping");
console.log(`A : ${a}`); //a= 20
console.log(`B : ${b}`); //b=10


a = a * b;  // a = 200
b = a / b;  // b = 200 / 20 = 10
a = a / b;  // b = 200 / 10 = 20


console.log("After Swapping");
console.log(`A : ${a}`);
console.log(`B : ${b}`);