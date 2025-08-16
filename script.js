let num1 = document.querySelector("#num1");
let num2 = document.querySelector("#num2");
//  const fnum1= num1.value.trim();
//   const fnum2= num2.value.trim();

const result = document.querySelector("#result");
console.log(num1);
function add() {
    result.innerHTML= `${num1.value}+${num2.value} = ${num1.valueAsNumber + num2.valueAsNumber}`;
    console.log("sum = ",num1.valueAsNumber + num2.valueAsNumber);
    

}
function subtract() {
    result.innerHTML= `${num1.value}-${num2.value} = ${num1.valueAsNumber - num2.valueAsNumber}`;
    console.log("sum = ",num1.valueAsNumber - num2.valueAsNumber);
    

}
function multiply() {
    result.innerHTML= `${num1.value}*${num2.value} = ${num1.valueAsNumber * num2.valueAsNumber}`;
    console.log("sum = ",num1.valueAsNumber * num2.valueAsNumber);
    

}
function divide() {
    result.innerHTML= `${num1.value}/${num2.value} = ${num1.valueAsNumber / num2.valueAsNumber}`;
    console.log("sum = ",num1.valueAsNumber / num2.valueAsNumber);


}
let fnum1 = num1.value
num1.addEventListener('click',
    num1.value = fnum1.value4
)
    // function one() {
    // num1.value = num1.value + 1
    



