import { readIndexTxtOneLineReturnArray } from "../helpers/index.js"

var input = readIndexTxtOneLineReturnArray()

var count = 0
const rotatiion = [ 'r', 'o', 'y', 'g', 'b', 'v' ]
const sortedRotation = [ 'r', 'v', 'b','g','y','o' ]
const sorted = input.sort(
    function(a, b){                              
        return sortedRotation.indexOf(a) - sortedRotation.indexOf(b)
    }
)
console.log(sorted)

var currentIndex = 0

sorted.forEach(instruction => {
    const rotatiionIndex = rotatiion.indexOf(instruction)
    const distanceToNext = rotatiionIndex - currentIndex

    currentIndex = rotatiionIndex
    if(distanceToNext === 0) count+=6
    else if (distanceToNext < 0) count+=6+distanceToNext // negative value
    else count += distanceToNext

 
});

console.log(count)