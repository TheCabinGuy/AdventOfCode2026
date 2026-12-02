const testInput = `obbvb`

const repeatingPattern = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}

const inputFromTextFile = require("fs").readFileSync("input.txt", "utf8");

function decodeInput(input) {
    return input.split("");
}

function calculateProgramDistance(instructions) {
    return instructions.reduce((totalDistance, waypoint) => {
        const currPosition = totalDistance % 6;

        // r -> o
        if(repeatingPattern[waypoint] > currPosition) {
            return repeatingPattern[waypoint] - currPosition + totalDistance
        }
        // v -> o
        return (repeatingPattern[waypoint] + 6) - currPosition + totalDistance
    }, 0)
}

function answer1() {
    return calculateProgramDistance(decodeInput(inputFromTextFile))
}

console.log(answer1())

const testInput2 = "rybryb";

function answer2() {
    return calculateProgramDistance(Object.entries(decodeInput(inputFromTextFile).reduce((prev, curr) => {
        prev[curr] += 1;
        return prev;
    }, {
        "r": 0,
        "v": 0,
        "b": 0,
        "g": 0,
        "y": 0,
        "o": 0,
    })).reduce((prev, curr) => {
        return prev.concat(Array.from(curr[0].repeat(curr[1])))
    }, []))
}

console.log(answer2())