const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`


const inputFromTextFile = require("fs").readFileSync("input.txt", "utf8");

function decodeInput(input) {
    return input.split(/\r?\n/);
}

function countInventory(input) {
    return Object.entries(input.reduce((prev, curr) => {
        if(prev[curr] !== undefined) {
            prev[curr]++
        } else {
            prev[curr] = 1
        }
        return prev
    }, {}))
}


function answer1() {
    const inventory = countInventory(decodeInput(inputFromTextFile)).sort((a, b) => b[1] - a[1])

    return inventory[0][0] * inventory[1][0] * inventory[2][0]
}

console.log(answer1());

function answer2() {
    const inventory = countInventory(decodeInput(inputFromTextFile)).sort((a, b) => a[1] - b[1])

    return inventory[0][0] * inventory[1][0] * inventory[2][0]
}

console.log(answer2());