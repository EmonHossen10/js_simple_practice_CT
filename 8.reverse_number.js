function reverseNumber(num) {
    return num.toString().split('').reverse().join('');
}

// Example
console.log(reverseNumber(12345));