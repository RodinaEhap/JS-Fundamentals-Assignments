function q1(num) {
  return Number(num) + 7; //+num "implicit"
}
function q2(val) {
  return !val ? "Invalid" : val;
}
function q3() {
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
  }
}
function q4(arr) {
  return arr.filter((num) => num % 2 === 0);
}
function q5(a1, a2) {
  return [...a1, ...a2];
}
function q6(d) {
  switch (d) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day number";
  }
}
function q7(arr) {
  return arr.map((s) => s.length);
} /*
function q7(arr){
  let lenS=[];
  for(ele of arr){
    lenS.push(ele.length);
  }
  return lenS;
}*/
function q8(num) {
  return num % 3 === 0 && num % 5 === 0
    ? "Divisible by both"
    : "Not divisible by both";
}
const q9 = (num) => num * num;
function q10(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}
function q11(...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}
function q12() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("SUCCESS");
    }, 5000);
  });
}
function q13(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}
function q14(obj) {
  return Object.keys(obj);
}
function q15(string) {
  return string.split(" ");
}

//implementation...................................................................................................................................
console.log("Q1:", q1("123"));
console.log("Q2:", q2(0));
console.log("Q3:");
q3();
console.log("Q4:", q4([1, 2, 3, 4, 5]));
console.log("Q5:", q5([1, 2, 3], [4, 5, 6]));
console.log("Q6:", q6(2));
console.log("Q7:", q7(["a", "ab", "abc"]));
console.log("Q8:", q8(15));
console.log("Q9:", q9(5));
console.log("Q10:", q10({ name: "John", age: 25 }));
console.log("Q11:", q11(1, 2, 3, 4, 5));
q12()
  .then((res) => console.log("Q12:", res))
  .catch((error) => console.log(error));
console.log("Q13:", q13([1, 3, 7, 2, 4]));
console.log("Q14:", q14({ name: "John", age: 30 }));
console.log("Q15:", q15("The quick brown fox"));
//--------------------------------------------------------------------------------------------------------------------------------------------------
/*B. Part 2: Essay Questions========================================================================================================================
1. What is the difference between forEach and for...of? 
-forEach:
An array (method) that runs a function for every single item.
you cannot use break or continue to stop it early.
It doesn't wait for your API calls (Parallel), so your code might finish before your data arrives

-for...of 
A (standard language loop) that walks through any (iterable) thing (Arrays, Strings, Sets, ...).
It gives you full control. You can use break to stop, continue to skip, and it handles async/await by waiting for each promise one by one(Sequential).

When would you use each?
When you want to do a simple task like printing or updating items for every element in an array, forEach is good.
Any situation that needs logic. If you need to stop early, skip an item, or wait for an API call, for...of is the best.*/

const cart = [
  {
    id: 1,
    name: "Phone",
  },
  {
    id: 2,
    name: "Laptop",
  },
  {
    id: 3,
    name: "Tablet",
  },
];
//Early Exit with for...of
for (const item of cart) {
  if (item.name === "Laptop") {
    console.log("\nlaptop is exist\n");
    break;
  }
}
//Simple display with for each
cart.forEach((p) => {
  console.log(p.name);
});

//===================================================================================================================================================

/*2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
- What is hoisting?
Hoisting is how JavaScript prepares code before running it 
where JavaScript scans code and moves all variable and function declarations to the top of their scope.
With var:
JavaScript moves the variable name to the top and gives it a default value of (undefined).
Because of this, if you try to use it before you write its line,
you won't get an error; you just get undefined.

- What is the Temporal Dead Zone (TDZ)?
The area between the start of the block and the line where you write let or const is the TDZ.
The TDZ is a dark Zone for let and const.
Even though JavaScript knows these variables exist (because of hoisting),
it forbids you from touching them until the code execution reaches the line where you actually declare them.
If you try to use them inside this zone,
JavaScript will (stop) you and throw a ReferenceError( Cannot access 'variable name' before initialization).
*/

//console.log(myVar2);//Cannot access 'myVar2' before initialization
console.log("\n", myVar, "\n"); //undefined after hoisting
let myVar2 = 20;
var myVar = 10;

//=====================================================================================================================================================
/*3. What are the main differences between == and ===?
- The == (Loose Equality)
It only checks if the values are the same.
If the data types are different (like a number and a string), it tries to convert them implicitly to be the same before comparing (Type Coercion).

- The === (Strict Equality)
It checks if both the value AND the data type are the same.
It never converts anything. If the types don't match, it immediately says false.
*/
console.log(300 == "300"); // true (coercion)
console.log(300 === "300"); // false (string!==number)
console.log(0 == ""); // true (0 Falsy "" Falsy)
console.log(0 === ""); // false (0 number "" empty string not the same)
console.log(null == undefined); // true (nullish value)
console.log(null === undefined); // false (null is object !==undefined is undefined)
console.log(false == 0); // true
console.log(false === 0); // false (false is bbolean !==0 is number)

//======================================================================================================================================================
/*4. Explain how try-catch works and why it is important in async operations.

try block: You put your "risky" code here. This is the code that might fail.
catch block: This is the "safety zone" If the code in the try block crashes,
the program immediately jumps to the catch block instead of breaking your app.

Why is it important for async operations?
When you fetch data from an API, you are relying on an external server.
You not sure that the server is working perfectly or that the user has a stable internet connection.
If the API fails, try-catch prevents your website from freezing or showing a blank page ,
you can use the catch block to show a friendly message to the user
so you, as the developer, can see exactly what went wrong.
 ==========================================================================================================================================================
5. What’s the difference between type conversion and coercion? Provide examples of each.

-Type Conversion (Explicit)
This is when you (manually) change a value from one type to another.
It makes your code very clear, readable, and predictable.
 
-Type Coercion (Implicit)
This is when JavaScript (automatically) changes the type for you behind the scenes.
It happens when you use operators (==, +, -, ...) with different data types,
and JS tries to make them "compatible" to complete the operation without crash.
It can lead to "hidden" bugs.
 */

let n = "10";
console.log(`
${Number(n) + 20}`);
let result = "5" - 2; // turn '5' into 5
console.log(result); // 3

let text = "Hello " + 10; // turn 10 into '10' and make by + (String Concatenation)
console.log(text); // "Hello 10" (String)

// ==========================================================================================================================================================
/*//activate input...................................................................................................
const { error } = require("console");
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});*/
//................................................................................................................
/*
rl.question("Q1 - Enter your number to make addition: ", (n1) => {
  console.log(q1(n1));
  rl.question("Q2 - Enter value to check: ", (v) => {
    console.log(q2(v));
    console.log("Q3 - Printing 1-10 skipping evens:");
    q3();
    rl.question("Q4 - Enter numbers: ", (n4) => {
      console.log(q4(n4.split(" ").map(Number)));
      rl.question("Q5 - Array 1: ", (a1) => {
        rl.question("Q5 - Array 2: ", (a2) => {
          console.log(q5(a1.split(" ").map(Number), a2.split(" ").map(Number)));
          rl.question("Q6 - Enter day number (1-7): ", (d) => {
            console.log(q6(Number(d)));
            rl.question("Q7 - Enter strings: ", (s) => {
              console.log(q7(s.split(" ")));
              rl.question("Q8 - Enter number to check div 3 & 5: ", (n8) => {
                console.log(q8(Number(n8)));
                rl.question("Q9 - Enter number to square: ", (n9) => {
                  console.log(q9(Number(n9)));
                  rl.question("Q10 - Enter JSON for person: ", (j1) => {
                    try {
                      console.log(q10(JSON.parse(j1)));
                    } catch (e) {
                      console.log(e.message);
                    }
                    rl.question("Q11 - Enter numbers to sum: ", (n11) => {
                      console.log(q11(...n11.split(" ").map(Number)));
                      console.log("Q12 - Promise: ");
                      q12().then((msg) => {
                        console.log(msg);
                        rl.question(
                          "Q13 - Enter numbers for largest: ",
                          (n13) => {
                            console.log(q13(n13.split(" ").map(Number)));
                            rl.question("Q14 - Enter JSON for keys: ", (j2) => {
                              console.log(q14(JSON.parse(j2)));
                              try {
                                console.log(q10(JSON.parse(j1)));
                              } catch (e) {
                                console.log(e.message);
                              }
                              rl.question(
                                "Q15 - Enter string to split: ",
                                (s15) => {
                                  console.log(q15(s15));
                                  rl.close();
                                },
                              );
                            });
                          },
                        );
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
});*/
