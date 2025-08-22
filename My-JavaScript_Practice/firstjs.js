"use strict";
// reserve the words for the future
// tell if there's any variable error like without declaring it

const x = 18,
  y = 20;

if (x < y) {
  console.log(y);
} else {
  console.log(y + 1);
}

for (let i = 0; i <= 10; i++) {
  console.log(i);
}

console.log(1 + "3");
const firstName = 0;

if (firstName) {
  console.log(1);
} else console.log("Mukul");

let t = 18 == "18";
if (t) console.log("this works");

//const str = Number(prompt("this is an amazing Number "));
//console.log(str);

// if(str == 23) console.log("t");

// else console.log(7);

let dx = false;
const yx = true;

if (yx) dx = true;
if (dx) console.log("trueee");

function addTwoNos(first, second) {
  // function with parameters
  let ans = first + second;
  const res = `addition of ${first} and ${second} gives ans`;
  return res;
}

let first = 3,
  second = 5;

const finalRes = addTwoNos(first, second); // arguements passed
console.log(finalRes);

// this is a function declaration
function calculateAge(birthYear) {
  let currYear = 2025;
  const age = currYear - birthYear;
  return age;
}
const myAge1 = calculateAge(2002);
console.log(myAge1);

// function expression - function without a name - also called
// an anomynous function.
const calculateAge2 = function (birthYear) {
  let currYear = 2025;
  const age2 = currYear - birthYear;
  return age2;
};

const age2 = calculateAge2(2003);
console.log(age2);
// a process hositing learn here

// arrow funcition - for one parameeter and one line code.

const age3 = (birthYear) => 2037 - birthYear;

const finalage = age3(2003);
console.log(finalage);

// arrow function - A little complex
// when needed more than one line use curly braces {} also the
// return statement.
// unshift to add in the beginning
// push to add in the starting of the array
// index of gives the index of the elements or a string
// array.include('string') - true if present / false if absent

const friends = ["mike", "piyush", "rishabh", "afaque"];
const arr = new Array(32, 343, 53, 23);
console.log(arr);
console.log(friends[friends.length - 4]);
