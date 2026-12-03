import { readIndexTxtReturnArray } from "../helpers/index.js"

var input = readIndexTxtReturnArray()

const matrix = []

input.forEach(line => {
    matrix.push(line.split(''))
});

const rotateClockwise = (m) =>
    m[0].map((_, col) => m.map(row => row[col]).reverse());

console.log(rotateClockwise(matrix))
console.log(matrix)
