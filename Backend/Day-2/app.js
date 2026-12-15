const { add, subtract, multiply, divide } = require("./math");
const user = require("./user");

console.log(add(5,3));
console.log(subtract(3,2));
console.log(multiply(2,3));
console.log(divide(4,2));

console.log(user.name);
console.log(user.age);
console.log(user.course);
