function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

// Example
console.log("GCD:", gcd(12, 18));
console.log("LCM:", lcm(12, 18));