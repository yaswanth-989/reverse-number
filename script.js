function reverseAndDisplay(){
    let num = parseInt(N.value);    //Read Input

    if(isNaN(num)){
        result.classList.add("error");
        R.innerHTML = "ERROR";
        errmsg.style.display = "block";
    }
    else{
        result.classList.remove("error");
        errmsg.style.display = "none";
        let res = reverseDigits(num);   //Function Call
        R.innerHTML = res;              //Display Result
    }
}
function reverseDigits(num){
    //Negative sign
    let negSign = 1;
    if(num < 0)
        negSign = -1;

    num = Math.abs(num); 

    //Reverse the digits
    let reverse = 0;
    while(num != 0)
    {
        let digit = num % 10; 
        reverse = (reverse * 10) + digit; //Handle reverse order
        num = Math.floor(num / 10); //Remove last digit
    }

    return reverse * negSign;
}