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

  const includes = (value) => {
    let currentNode = root;
    while (currentNode !== null) {
      if (value === currentNode.data) {
        return true;
      } else if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else currentNode = currentNode.right;
    }
    return false;
  };

  const insert = (value) => {
    let currentNode = root;
    while (currentNode !== null) {
      if (value === currentNode.data) {
        return;
      } else if (value < currentNode.data) {
        if (currentNode.left === null) {
        currentNode.left = Node(value);
        return;
      } 
       currentNode = currentNode.left;
      } else if (value > currentNode.data) {
        if (currentNode.right === null) {
        currentNode.right = Node(value);
        return;
      }
      currentNode = currentNode.right;
      } 
    }
  };

  const deleteItem = (value) => {
let currentNode = root;
let parentNode;
while(currentNode !== null){
  if(value === currentNode.data && currentNode.left === null && currentNode.right === null){
  
  }
if(value < currentNode.data){
  parentNode = currentNode
  currentNode = currentNode.left
}
else if(value > currentNode.data){
  parentNode = currentNode
  currentNode = currentNode.right
}
  }
  }
  return {
    root,
    includes,
    insert,
    deleteItem
  };
}
