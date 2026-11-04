import { Node } from "./Node.js"

export function Tree(array){

const buildTree = (array) => {
        const goodArray =  [...new Set(array)];
        const sortedArray = goodArray.sort((a, b) => a - b)
        const root = Math.floor(sortedArray.length / 2)
        return sortedArray[root - 1]
}

    let root = buildTree(array)

    return {
       
        root
    }
}