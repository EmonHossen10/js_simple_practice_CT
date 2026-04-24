function isValidTriangle(a, b, c) {
    if (a + b > c && a + c > b && b + c > a) {
        return "Valid Triangle";
    } else {
        return "Not a Triangle";
    }
}

// Example
console.log(isValidTriangle(3, 4, 5));