let numberOne
let numberTwo
let operator
let result

numberOne=parseInt(prompt("type first number"));
numberTwo=parseInt(prompt("type second number"));
operator=(prompt("type + for sum - for sub * for mult and / for division"))
function calculator(){




if(operator=="+"){
result=numberOne+numberTwo;
}

else if(operator=="-"){
result=numberOne-numberTwo;
}
else if(operator=="*"){
result=numberOne*numberTwo;
}
else if (operator=="/") {
    result=numberOne/numberTwo;

}
return result;
}

let getresult=calculator();

console.log(getresult);

alert(calculator());