// let num1 = 0;
// let num2 = 1;
// let numberofelements = 10;

// console.log(num1);
// console.log(num2);

// for(i = 2; i < 10; i++){
//     let num3 = num1 + num2; //1;
//     console.log(num3);
//     num1 = num2;
//     num2 = num3;
// }


let num = +prompt(`Enter any number: `);

let a = 0;
let b = 1;
// let c;

for(let i = 1; i <= num; i++){
    document.write(`${a} &nbsp;`);

    a = a+b;
    b = a-b;

    // c = a+b;
    // a = b;
    // b = c;
}