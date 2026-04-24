function quadratic(a, b, c) {
    let d = b * b - 4 * a * c;

    if (d > 0) {
        let r1 = (-b + Math.sqrt(d)) / (2 * a);
        let r2 = (-b - Math.sqrt(d)) / (2 * a);
        return `Roots are real: ${r1}, ${r2}`;
    } 
    else if (d === 0) {
        let r = -b / (2 * a);
        return `Roots are equal: ${r}`;
    } 
    else {
        return "Complex roots";
    }
}

// Example
console.log(quadratic(1, -3, 2));