import { Tree } from "./Tree.js";
import { prettyPrint } from "./PrettyPrint.js";
const finishedTree = Tree([50, 30, 80, 60, 90, 70])
console.log(finishedTree.includes(3))

console.log(finishedTree.deleteItem(50))
prettyPrint(finishedTree.root)
