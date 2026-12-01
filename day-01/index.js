import { readIndexTxtReturnArray } from "../helpers/index.js";

var input = readIndexTxtReturnArray()
const content = new Map()
input.forEach(num => {
    if(content.has(num)){
        const currentCount = content.get(num)
        content.set(num, currentCount+1)
    }else{
        content.set(num, 1)
    }
});

const ordered = [...content].sort(([, a], [, b]) => b - a);
const top3 = ordered.slice(0,3)
const least3 = ordered.slice(ordered.length-3, ordered.length)

const multiplied = top3[0][0] * top3[1][0] * top3[2][0]
const multiplied2 = least3[0][0] * least3[1][0] * least3[2][0]

console.log(multiplied2)