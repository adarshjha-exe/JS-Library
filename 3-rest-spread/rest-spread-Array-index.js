// #################### SPREAD on [] ####################
let fruits = ['apple', 'banana', 'mango'];
console.log(...fruits); // "apple" "banana" "mango" -- not in bracket

// 1. Merge 2 array
const mergedArray = [...arr1, ...arr2]; // [ 1, 2, 3, 4, 5, 6 ]

// 2. copy Array
let originalArray = [1, 2, 3];

let wrong = originalArray;
wrong.push(4);
console.log(originalArray); // [1, 2, 3, 4]  ← original array changed (same mem ref)

let correctWayArrayCopy = [...originalArray];
correctWayArrayCopy.push(4); // original is safe

// 3. Insert in b/w of array
let newItems = ['a', 'f', ...items, 'y'];

// 4. pass array in function
let nums = [10, 20, 30];

function add(a, b, c) {
  console.log(a + b + c);
}

add(...nums); // 60 // same as add(10, 20, 30)

// #################### REST OPERATOR ON ARRAY ####################

// 1. Unlimited args in function
function print(...input) {
  console.log(input); // [input]
}
print(3, 354, 534, 534, 534, 5, 345, 34, 5, 34, 534, 5, 34, 534, 5, 34, 5);

// 2. first Argument seperate , others together
function print2(arg1, arg2, ...args) {
  console.log(arg1); // 3
  console.log(arg2); // 354
  console.log(args); // [534, 534, 534, 5, 345,......]
}
print2(3, 354, 534, 534, 534, 5, 345, 34, 5);

// ######

// 3. SPREAD VS REST

let arr = [1, 2, 3];
console.log(...arr); // 1 2 3

function fn(...args) {
  console.log(args); // [1, 2, 3]  ← array
}
fn(1, 2, 3);

//##############GOTCHAS########################################

// SPREAD :
// 1. Spread shallow copy karta hai, deep nahi
// 2. spread sirf iterable(arr,string,obj) pe kaam karta hai

// REST :
// 1. Rest hamesha LAST mein hona chahiye
// 2. Sirf ek hi Rest allowed hai ❌ do rest nahi ho sakte
// 3. Agar kuch bacha nahi toh empty array milega, error nahi.
let [first, second, ...remaining] = [1, 2];
console.log(remaining); // []  ← empty array, error nahi ✅
// 4 — Rest sirf destructuring aur function params mein kaam karta hai
// ✅ function params mein
function fn(...args) {}

// ✅ destructuring mein
let [a, ...b] = [1, 2, 3];

/**
 * SUMMARY :
 * Position : REST : Sirf last mein || SPREAD : Kahin bhi
 * Kitni baar : REST : Sirf ek baar || SPREAD : Multiple times
 * Shallow/Deep : REST : — || SPREAD : Shallow copy karta hai
 * Kahan kaam karta hai : REST :  Destructuring + function params || SPREAD : Kisi bhi iterable pe
 */
