
const isPalindrome = (str) => {
  // Your one-liner goes here!
  return str === str.split("").reverse().join("");
};

// a Palindrome is word which have both backword and foward spellings are same

// Test it
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("noon")); // false
console.log(isPalindrome("civic")); // false
console.log(isPalindrome("mom")); // false
console.log(isPalindrome("ibo")); // false
