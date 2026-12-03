function determinePi(radius) {
    return radius % 7 === 0 ? 22 / 7 : 3.14;
}

function calculateArea(radius) {
    const pi = determinePi(radius);
    return pi * radius * radius;
}

function calculateCircumference(radius) {
    const pi = determinePi(radius);
    return 2 * pi * radius;
}

function calculateCircle(radius) {
    return {
        radius,
        area: calculateArea(radius),
        circumference: calculateCircumference(radius),
    };
}

const r = 12;
const result = calculateCircle(r);

console.log(result.area, result.circumference);