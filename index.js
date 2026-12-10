const circleCalculator = {
    areaFormula(pi, radius) {
        return pi * radius * radius;
    },
    circumferenceFormula(pi, radius) {
        return 2 * pi * radius;
    },
    determinePi(radius) {
        if (radius % 7 === 0) {
            return 22 / 7;
        } else {
            return 3.14;
        }
    },
    calculate(radius, callbackName) {
        const pi = this.determinePi(radius);
        return this[callbackName](pi, radius);
    }
};

let radius = 12;
console.log(
    radius,
    circleCalculator.calculate(radius, "areaFormula"),
    circleCalculator.calculate(radius, "circumferenceFormula")
);

radius = 16;
console.log(
    radius,
    circleCalculator.calculate(radius, "areaFormula"),
    circleCalculator.calculate(radius, "circumferenceFormula")
);