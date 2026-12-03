
function areaFormula(pi, radius) {
    return pi * radius * radius;
}

function circumferenceFormula(pi, radius) {
    return 2 * pi * radius;
}

const circleCalculator = {
    radius: 12,
    determinePi() {
        if (this.radius % 7 === 0) {
            return 22 / 7;
        } else {
            return 3.14;
        }
    },


    calculate(callback) {
        const pi = this.determinePi();
        return callback(pi, this.radius);
    },

    calculateAll() {
        return {
            radius: this.radius,
            area: this.calculate(areaFormula),
            circumference: this.calculate(circumferenceFormula),
        };
    },
};


let result = circleCalculator.calculateAll();
console.log(result.radius, result.area, result.circumference);

circleCalculator.radius = 15;
result = circleCalculator.calculateAll();
console.log(result.radius, result.area, result.circumference);