let num = +prompt("Enter any number:");

let sum = 0;

while(num >= 10)
{
    sum = 0;

    while(num > 0)
    {
        let rem = num % 10;

        sum = sum + rem;

        num = Math.floor(num / 10);
    }

    num = sum;
}

document.write(`Final: ${num}`);