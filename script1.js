/*console.log("Hello, JavaScript!");

var a = 10;
let b = 20;
const c = 30;

b = 25;

console.log(a, b, c);

let name = "Chandana";
let age = 22;
let isStudent = true;
let job;
let emptyValue = null;
let person = {name: "Chandana", age: 22 };
let id = Symbol('id');

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof job);
console.log(typeof emptyValue);
console.log(typeof person);
console.log(typeof id);

let x1= 10;
let y1 = 3;
console.log(x1 + y1);  
console.log(x1 - y1);  
console.log(x1 * y1);
console.log(x1 / y1); 
console.log(x1% y1);  
console.log(x1** y1); 

let n = 5;
n += 3;
n -= 2;
n *= 2;
n /= 3;
n %= 2;
console.log(n);

let a1 = 10, a2 = "10";
console.log(a1 == a2);
console.log(a1 === a2);
console.log(a1 != a2);
console.log(a1 !== a2);
console.log(a1 > 5);
console.log(a1 <= 10);

let isLoggedIn = true;
let hasAccess = false;
console.log(isLoggedIn && hasAccess);
console.log(isLoggedIn || hasAccess);
console.log(!isLoggedIn);

let age1 = 18;
let canVote = (age1 >= 18) ? "Yes, can vote" : "No, too young";
console.log(canVote);

let p = 5;
let q = 3;
console.log(p & q);
console.log(p | q);
console.log(p ^ q);
console.log(~p);
console.log(p << 1);
console.log(p >> 1);

let myage = 20;
if (myage >= 18) {
  console.log("You are eligible to vote.");
}

let marks = 40;
if (marks >= 50) {
  console.log("You passed!");
} else {
  console.log("You failed!");
}

let score = 85;
if (score >= 90) {
  console.log("Grade A");
} else if (score >= 75) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  default:
    console.log("Invalid day");
}

for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}

let i = 1;
while (i <= 5) {
  console.log("Count:", i);
  i++;
}

let x = 1;
do {
  console.log("Value:", x);
  x++;
} while (x <= 3);

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i);
}

for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}

for (let i = 1; i <= 3; i++) {
  console.log("Outer loop:", i);
  for (let j = 1; j <= 2; j++) {
    console.log("   Inner loop:", j);
  }
}



const greet = function(name) {
  return `Hello, ${name}!`;
};
console.log(greet("Chandana"));

const add = function(a, b) {
  return a + b;
};
console.log(add(5, 10));

const multiply = (x, y) => x * y;
console.log(multiply(3, 7));

const divide = (a, b) => a / b;
console.log(divide(20, 5));

const greetUser = (name = "Guest") => `Welcome, ${name}`;
console.log(greetUser());
console.log(greetUser("Chandana"));

setTimeout(() => console.log("Anonymous arrow function executed"), 1500);


const fruits = ["apple", "banana", "mango"];
fruits.push("orange");
fruits.pop();
console.log(fruits);

const numbers = [10, 20, 30, 40, 50];
const result = numbers.filter(n => n > 25);
console.log(result);

const names = ["Chandana", "Rahul", "Anu"];
console.log(names.includes("Anu"));
console.log(names.indexOf("Rahul"));

const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = arr1.concat(arr2);
console.log(merged.slice(1, 3));


const nameof = "Chandana";
console.log(nameof.length);
console.log(nameof.charAt(3));

const text = "JavaScript";
console.log(text.substring(0, 4));
console.log(text.slice(4));

const str = "I love JavaScript";
console.log(str.replace("love", "like").split(" "));

const person1 = { name: "Chandana", age: 22, city: "Hyderabad" };
console.log(person1.name);
console.log(person1["city"]);

const user = {};
user.name = "chandana";
user.age = 25;
delete user.age;
console.log(user);


let m = 10;
const y = 20;
var z = 30;
console.log(m, y, z);

const added = (a, b) => a + b;
console.log(added(5, 3));

const nameofme = "Chandana";
const ageofme = 22;
console.log(`My name is ${nameofme} and I am ${ageofme} years old.`);

const [e, f] = [10, 20];
const {name: userofme, city} = {name: "Anu", city: "Hyderabad"};
console.log(e, f, userofme, city);


*/

let title = document.getElementById("title");
console.log(title.textContent);

let para = document.getElementsByClassName("para");
console.log(para[0].textContent);

