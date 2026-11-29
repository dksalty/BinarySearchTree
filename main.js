import { Tree } from "./Tree.js";
import { prettyPrint } from "./PrettyPrint.js";
function randomNumbers(){
  const TenRandomNumbers = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100) + 1)
  return TenRandomNumbers
}
let getRandomNumbers = randomNumbers();
let finishedTree = Tree(getRandomNumbers);

while (finishedTree.isBalanced() === false) {
  getRandomNumbers = randomNumbers();
  finishedTree = Tree(getRandomNumbers);
}
prettyPrint(finishedTree.root);
let array = [];
function callbackFunction(element) {
  array.push(element);
}
console.log(finishedTree.isBalanced())
console.log(finishedTree.levelOrderForEach(callbackFunction))
console.log(array)
array = []
console.log(finishedTree.postOrderForEach(callbackFunction));
console.log(array)
array = []
console.log(finishedTree.inOrderForEach(callbackFunction))
console.log(array)
array = []
console.log(finishedTree.preOrderForEach(callbackFunction))
console.log(array)
array = []
finishedTree.insert(130)
finishedTree.insert(150)
finishedTree.insert(110)
finishedTree.insert(180)
finishedTree.insert(120)
finishedTree.insert(190)
prettyPrint(finishedTree.root);
console.log(finishedTree.isBalanced())
finishedTree.rebalance()
prettyPrint(finishedTree.root)
console.log(finishedTree.isBalanced())
console.log(finishedTree.levelOrderForEach(callbackFunction))
console.log(array)
array = []
console.log(finishedTree.postOrderForEach(callbackFunction));
console.log(array)
array = []
console.log(finishedTree.inOrderForEach(callbackFunction))
console.log(array)
array = []
console.log(finishedTree.preOrderForEach(callbackFunction))
console.log(array)
array = []