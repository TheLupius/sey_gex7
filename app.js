const a = 6;
const b = 7;

let sumResult = a + b;
let mulResult = a * b;
let compare = a < b;

function sum(x, y) {
    return x + y;
}

const multiply = (x, y) => x * y;

console.log("a =", a);
console.log("b =", b);
console.log("Обычная функция sum(a, b) =", sum(a, b));
console.log("Стрелочная функция multiply(a, b) =", multiply(a, b));
console.log("Сравнение a < b =", compare);

document.getElementById("output").innerHTML =
    "Сумма a + b = " + sumResult +
    "<br>Умножение a × b = " + mulResult +
    "<br>Сравнение a < b: " + compare;
