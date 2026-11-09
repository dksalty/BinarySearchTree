import { Tree } from "./Tree.js";
import { prettyPrint } from "./PrettyPrint.js";
const finishedTree = Tree([1,2,3,4,5,6,7])
console.log(finishedTree.includes(3))
console.log(finishedTree.insert(8))
prettyPrint(finishedTree.root)
