const fact = (num) => {

    if(num <= 1)
                return 1;
     else 
        return num * fact (num - 1)
    
}
const ans = fact(5) 

document.write(ans);


