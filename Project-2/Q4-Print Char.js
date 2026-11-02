
let start = prompt("Enter start character:");
let end = prompt("Enter end character:");

let a = start.charCodeAt(0);
let b = end.charCodeAt(0);

do
{
    document.write(`${String.fromCharCode(a)} &nbsp;`);

    a++;

} while(a <= b);