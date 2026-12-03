import { readIndexTxtReturnArray } from "../helpers/index.js"

var input = readIndexTxtReturnArray()

var count = 0

console.log(input)

const squaresMap = new Map()

input.forEach((line, lineIndex) => {

    var hashPos = undefined
    var hashFound = undefined
    var initialHashPos = undefined

    const distances = []

   for(let i = 0; i <line.length+1; i++){

    if (line.charAt(i) === '#'){
        for(let j = i+1; j <line.length+1; j++){
            //distance to next
            if (line.charAt(j) === '#'){
               if(j-i!==0) distances.push([i,j-i])
            }
        }
        // console.log(distances)
    }
   }

   squaresMap.set(lineIndex, distances)
});

for (const [key, value] of squaresMap) {    
value.forEach(element => {
    let spacebetween = element[1]

    const targetRow = squaresMap.get(key+spacebetween)
    if(targetRow && targetRow.some((val) => {
        return val.every((v, i) => v === element[i]);
    }))count++
});
}

console.log(squaresMap)
console.log('count:',count)