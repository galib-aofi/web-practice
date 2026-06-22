let num1 = document.getElementById("num1");
//console.log(num1.value);
let num2= document.getElementById("num2");
let sign= document.getElementById("sign");
let btn = document.getElementById("btn");
let result = document.getElementById("r");

 btn.addEventListener("click",function(){
  let n1=parseFloat(num1.value);
  let n2=parseFloat(num2.value);
  if(sign.value==="+"){
    let sum = n1+n2;
    result.innerHTML= "result is: " + sum;
  }
   else if(sign.value==="-"){
    let sub = n1-n2;
     result.innerHTML= "result is: " + sub;
  }
   else if(sign.value==="*"){
    let mul = n1*n2;
     result.innerHTML= "result is: " + mul;
  }
   else {
    let div= n1/n2;
     result.innerHTML= "result is: " + div;
  }
 })
