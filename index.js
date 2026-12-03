const circleCalculator = {
    determinePi(radius) {
        if (radius % 7 === 0) {
            return 22 / 7;
        } else {
            return 3.14;
        }
    },

    calculateArea(radius) {
        const pi = this.determinePi(radius);
        return pi * radius * radius;
    },

    calculateCircumference(radius) {
        const pi = this.determinePi(radius);
        return 2 * pi * radius;
    },

    calculateAll(radius) {
        return {
            radius,
            area: this.calculateArea(radius),
            circumference: this.calculateCircumference(radius),
        };
    },
};

const r = 12;
const result = circleCalculator.calculateAll(r);

console.log(result.area, result.circumference);