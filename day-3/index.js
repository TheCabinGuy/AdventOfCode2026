const testInput = `#######
#######
#######
#######
#######
#######
#######`

const inputFromTextFile = require("fs").readFileSync("input.txt", "utf8");

function decodeInput(input) {
    return input.split(/\r?\n/).map((row) => row.split(""));
}

function answer1() {
    return decodeInput(inputFromTextFile).reduce((totalSquares, row, rowIndex, grid) => {
        let squareCount = 0;
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
            if(row[columnIndex] === ".") continue;
            const maxSquareSize = Math.min(row.length - 1 - columnIndex, grid.length - 1 - rowIndex);
            for (let squareSize = 1; squareSize <=maxSquareSize; squareSize++) {
                if(
                    row[columnIndex + squareSize] === '#' &&
                    grid[rowIndex + squareSize][columnIndex] === '#' &&
                    grid[rowIndex + squareSize][columnIndex + squareSize] === '#'
                ) {
                    squareCount++
                }
            }
        }
        return totalSquares + squareCount;
    }, 0);
}

console.log(answer1())

function answer2() {
    return decodeInput(inputFromTextFile).reduce((totalSquares, row, rowIndex, grid) => {
        let squareCount = 0;
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
            if(row[columnIndex] === ".") continue;
            const maxSquareSize = Math.min(row.length - 1, grid.length - 1);
            for (let squareSize = maxSquareSize; squareSize > 0; squareSize--) {
                for (let diagonalOffset = 0; squareSize - diagonalOffset > 0; diagonalOffset++) {
                    if(
                        grid[rowIndex + diagonalOffset]?.[columnIndex + squareSize - diagonalOffset] === '#' &&
                        grid[rowIndex + squareSize - diagonalOffset]?.[columnIndex - diagonalOffset] === '#' &&
                        grid[rowIndex + diagonalOffset + squareSize - diagonalOffset]?.[columnIndex + squareSize - diagonalOffset - diagonalOffset] === '#'
                    ) {
                        squareCount++
                    }
                }
            }
        }
        return totalSquares + squareCount;
    }, 0);
}

console.log(answer2())