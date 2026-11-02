let num = +prompt("Enter any number:");

let temp = num;
let count = 0;
let sum = 0;

while(temp > 0)
{
    count++;
    temp = Math.floor(temp / 10);
}

temp = num;

while(temp > 0)
{
    let rem = temp % 10;
    let power = 1;

    for(let i = 1; i <= count; i++)
    {
        power = power * rem;
    }

    sum = sum + power;
    count--;

    temp = Math.floor(temp / 10);
}

if(sum == num)
{
    document.write(`${num} is Disarium number`);
}
else
{
    document.write(`${num} is not Disarium number`);
}