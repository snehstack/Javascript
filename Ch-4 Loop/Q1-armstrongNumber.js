let num = +prompt("Enter any number");
let y = num;
let sum = 0;

while (num !== 0) {
    let rem = num % 10;
    sum = sum + rem * rem * rem;
    y = Math.floor(num / 10);
}

if (y === sum) {
    document.write("Armstrong Number");
} else {
    document.write("Not Armstrong Number");
}