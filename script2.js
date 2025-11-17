//variable types
let age=22;
let name="chandana";
let isFollow=true;
let address;
let phone = null;
let person={name:"chandana", age:22};
let colors=["red","green","blue"];
function greet(){
    console.log("hello i am chandana");
}

console.log(typeof age);
console.log(typeof name);
console.log(typeof isFollow);
console.log(typeof phone);
console.log(typeof address);
console.log(typeof person);
console.log(typeof colors);
console.log(typeof greet);

// methods
//basic method example
let person1={
    pname:"chandana",
    page:22,
    greeting:function(){
        console.log("hi, i am " + this.pname+ "and my age is " + this.page);

    }

};
person1.greeting();

//another method without using function
 let calculator={
    add(a,b){
        return a+b;
    },
    Sub(a,b){
        return a-b;

    }

 };
 console.log(calculator.add(5,2));
 console.log(calculator.Sub(5,2));

 //using this keyword and string literal(backticks)

 let student={
    fullname:"lothumalla chandana",
    currentage:22,
    showDetails(){
        console.log(` my name is ${this.fullname} and my age is ${this.currentage}`);
    }

 };
 student.showDetails();

// methods using parameters
let cal ={
    adding(a,b){
        console.log("sum = ",a+b);

    },
    subtract(a,b){
        console.log("subtract = ",a-b);
    }
};
cal.adding(5,3);
cal.subtract(5,6);
//methods using multiple parameters

let detials={
    showDetails(studname,rollno,marks){
        console.log(`my name is ${studname} and rollno is ${rollno} and my marks is ${marks}`)
    }
};
detials.showDetails("chandana",10,90);
//method with default parameters 

let data={
    person(name="guest"){
        console.log(`hello! ${name}`);
    }
}
data.person("chandana");
data.person();

// method  with return 

let calculation ={
    mult(a,b){
        return a*b;
    }
    

};
let result=calculation.mult(5,3);
console.log(result);

// Method Returning String
let person2 = {
  getFullName(firstName, lastName) {
    return firstName + " " + lastName;
  }
};

let fullName = person2.getFullName("Lothumalla", "Chandana");
console.log("Full Name:", fullName);

// calling one method from another method

let data1={
    p1(){
        console.log("hi");
    },
    p2(){
        this.p1();
        console.log("how are you ?");
    }
};
data1.p2();

// Calling a Method that Returns a Value

let calc = {
  add(a, b) {
    return a + b;
  },
  displaySum(a, b) {
    let result = this.add(a, b);  
    console.log("Sum is:", result);
  }
};

calc.displaySum(10, 15);

// for loop

let x=10;
for(let i=0;i<=x;i++){
    console.log(i);

}

// print even no
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

//if -else

let ageof = 20;

if (ageof >= 18) {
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
} else if (score >= 60) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

// Arrays

//array creation
let fruits=["apple","banana","mango"];
console.log(fruits);

//accessing elements

let fruit=["apple","banana","mango"];
console.log(fruit[1]);

//changing array elements

let fruit1=["apple","banana","mango"];
fruit1[2]="papaya";
console.log(fruit1);

//lenth of array

let fru=["apple","banana","mango"];
console.log(fru.length);

//loop through array

let cities = ["Hyderabad", "Chennai", "Mumbai", "Delhi"];

for (let i = 0; i < cities.length; i++) {
  console.log(cities[i]);
}


//adding elements to array

let fruits1 = ["Apple", "Banana"];
fruits1.push("Mango");
console.log(fruits1);

let fruits2 = ["Apple", "Banana"];
fruits2.unshift("Orange");
console.log(fruits2);


let fruits3 = ["Apple", "Banana", "Mango"];
fruits3.pop();
console.log(fruits3);

let fruits4 = ["Orange", "Apple", "Banana"];
fruits4.shift();
console.log(fruits4);

// Reading elements from array

let numbers = [10, 20, 30, 40];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}


// conditional reading of elements

let number = [5, 10, 15, 20, 25];

for (let i = 0; i < number.length; i++) {
  if (number[i] > 10) {
    console.log(number[i]);
  }
}

let namei = null;
console.log(namei); // Output: null
console.log(typeof namei);

let a;
let b = null;

console.log(a); 
console.log(b); 

let user = null;

if (user === null) {
  console.log("No user found");
}

// async funtion

async function greet() {
  return "Hello Chandana!";
}

greet().then((message) => console.log(message));

// await function

async function fetchData() {
  console.log("Fetching data...");

  let promise = new Promise((resolve) => {
    setTimeout(() => resolve("Data Loaded"), 2000);
  });

  let result = await promise; // waits for 2 seconds
  console.log(result);
}

fetchData();


// try and catch 

async function getUser() {
  try {
    let promise = new Promise((_, reject) => {
      setTimeout(() => reject("User not found"), 2000);
    });

    let result = await promise;
    console.log(result);
  } catch (error) {
    console.log("Error:", error);
  }
}

getUser();

//promise

let promise = new Promise((resolve, reject) => {
 
  let success = false;
  if (success) {
    resolve("Task completed successfully");
  } else {
    reject("Something went wrong");
  }
});

promise
  .then((message) => console.log(message))   // if resolved
  .catch((error) => console.log(error));     // if rejected
