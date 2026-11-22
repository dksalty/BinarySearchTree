import { Tree } from "./Tree.js";
import { prettyPrint } from "./PrettyPrint.js";
const finishedTree = Tree([50, 30, 80, 60, 90, 70]);
console.log(finishedTree.includes(3));
console.log(finishedTree.deleteItem(50));
prettyPrint(finishedTree.root);
const array = [];
function callbackFunction(element) {
  array.push(element);
}
console.log(finishedTree.postOrderForEach(callbackFunction));
console.log(array);
console.log(finishedTree.height(60))
console.log(finishedTree.depth(60))
console.log(finishedTree.isBalanced())