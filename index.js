
function areaFormula(pi, radius) {
    return pi * radius * radius;
}

function circumferenceFormula(pi, radius) {
    return 2 * pi * radius;
}

function determinePi(radius){
    if (radius % 7 === 0) {
        return 22/7
    }else {
        return 3.14
    }
}

function calculate(radius, callback) {
    const pi = determinePi(radius)
    return callback(pi, radius)
}

let radius = 12
console.log(radius, calculate(radius, areaFormula), calculate(radius, circumferenceFormula))

radius = 16
console.log(radius, calculate(radius, areaFormula), calculate(radius, circumferenceFormula))

