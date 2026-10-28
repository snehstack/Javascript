let num = +prompt("Enter any number");
let length = 0;

while(num !== 0){
    num = Math.floor(num/10)
    length++;

}

document.write(`length: ${length}`);
