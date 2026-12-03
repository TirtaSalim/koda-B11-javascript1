const circleCalculator = {
    radius: 12,

    determinePi() {
        if (this.radius % 7 === 0) {
            return 22 / 7;
        } else {
            return 3.14;
        }
    },

    calculateArea() {
        const pi = this.determinePi();
        return pi * this.radius * this.radius;
    },

    calculateCircumference() {
        const pi = this.determinePi();
        return 2 * pi * this.radius;
    },

    calculateAll() {
        return {
            radius: this.radius,
            area: this.calculateArea(),
            circumference: this.calculateCircumference(),
        };
    },
};

const result = circleCalculator.calculateAll();

console.log(result.area, result.circumference);