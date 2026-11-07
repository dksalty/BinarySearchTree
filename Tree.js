import { Node } from "./Node.js";

export function Tree(array) {
  const removeDuplicates = [...new Set(array)];
  const sortedArray = removeDuplicates.sort((a, b) => a - b);
  const buildTree = (sortedArray) => {
    if (sortedArray.length === 0) {
      return null;
    }
    const root = Math.floor(sortedArray.length / 2);
    const rootNode = Node(sortedArray[root]);
    const rightArray = sortedArray.slice(root + 1, sortedArray.length);
    const leftArray = sortedArray.slice(0, root);
    const rightNode = buildTree(rightArray);
    const leftNode = buildTree(leftArray);
    rootNode.left = leftNode;
    rootNode.right = rightNode;
    return rootNode;
  };
  let root = buildTree(sortedArray);
  return {
    root,
  };
}
console.log(Tree([1,2,3,4,5,6,7]))