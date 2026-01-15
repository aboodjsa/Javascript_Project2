// STRING MANIPULATION FUNCTIONS

// 1. Reverse a String
function reverseString(str) {
  // Split string into array of characters, reverse it, then join back to string
  return str.split('').reverse().join('');
}

// 2. Count Characters
function countCharacters(str) {
  // Return the length of the string
  return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence.split(' ') // split into words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize each
    .join(' '); // rejoin into sentence
}

// ARRAY FUNCTIONS

// 4. Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr); // spread and get max
}

function findMin(arr) {
  return Math.min(...arr); // spread and get min
}

// 5. Sum of Array
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num; // add each number to total
  }
  return sum;
}

// 6. Filter Array (based on condition function)
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// MATHEMATICAL FUNCTIONS

// 7. Factorial (recursive)
function factorial(n) {
  if (n === 0) return 1; // base case
  return n * factorial(n - 1); // recursive call
}

// 8. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false; // 0 and 1 are not prime
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false; // divisible means not prime
  }
  return true;
}

// 9. Fibonacci Sequence
function fibonacci(n) {
  let fib = [0, 1]; // first two numbers
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]); // sum of last two
  }
  return fib.slice(0, n); // return first n numbers
}

// ==========================
// 🔍 TESTING EXAMPLES
// ==========================

console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("hello world")); // 11
console.log(capitalizeWords("my name is abood jamal")); // "My Name Is abood jamal"

console.log(findMax([3, 7, 1, 9])); // 9
console.log(findMin([3, 7, 1, 9])); // 1
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(filterArray([1, 2, 3, 4, 5], n => n > 3)); // [4, 5]

console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(isPrime(12)); // false
console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]