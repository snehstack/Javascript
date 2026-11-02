let num = +prompt("Enter any number:");

let last = num % 10;
let first = num;

while(first >= 10)
{
    first = Math.floor(first / 10);
}

let sum = first + last;

document.write(`Sum of first and last digit: ${sum}`);