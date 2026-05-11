var result = 5 + 5 + "5";
console.log(result);
console.log(typeof result);

var email = "lambiekho@gmail.com";
console.log(email.includes("@") + ", " + email.length);

var x = "My";
var y = "name";
var z = "is";
var fullName = `${x} ${y} ${z} Viktor.`;
console.log(fullName);

const userName = prompt("Введіть своє ім'я:");
console.log(userName);
const payment = 20;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень.`);