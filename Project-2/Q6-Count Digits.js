let num = +prompt("Enter any number:");

let count = 0;

if(num == 0)
{
    count = 1;
}

while(num > 0)
{
    num = Math.floor(num / 10);

    count++;
}

document.write(`Total number of digits: ${count}`);