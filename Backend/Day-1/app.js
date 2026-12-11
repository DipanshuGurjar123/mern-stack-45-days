const myName = "Dipanshu-Gurjar";

console.log("Hello, " + myName + "! Welcome to the Node.js application.");

const number1 = 10;
const number2 = 20;

const sum = number1 + number2;
console.log("The sum of " + number1 + " and " + number2 + " is " + sum);

function square(num) {
    const result = num * num;
    console.log("The square of " + num + " is " + result);
};
square(5)

function isEven(num) {
    if(num % 2 === 0) {
        console.log("Number is even");
    }
    else{
        console.log("Number is odd");
    }
};
isEven(10);