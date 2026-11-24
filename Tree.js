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
    if(root === null){
      root = Node(value)
      return
    }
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
    while (currentNode !== null) {
      if (
        value === currentNode.data &&
        currentNode.left === null &&
        currentNode.right === null
      ) {
        if (parentNode === undefined) {
          root = null;
        } else if (parentNode.left === currentNode) {
          parentNode.left = null;
        } else parentNode.right = null;
        return;
      }
      if (
        value === currentNode.data &&
        ((currentNode.left === null && currentNode.right !== null) ||
          (currentNode.left !== null && currentNode.right === null))
      ) {
        if (parentNode === undefined) {
          if (currentNode.left !== null) {
            root = currentNode.left;
          } else root = currentNode.right;
          return;
        } else if (parentNode.left === currentNode) {
          if (currentNode.left === null && currentNode.right !== null) {
            parentNode.left = currentNode.right;
          } else parentNode.left = currentNode.left;
          return;
        } else if (parentNode.right === currentNode) {
          if (currentNode.left === null && currentNode.right !== null) {
            parentNode.right = currentNode.right;
          } else parentNode.right = currentNode.left;
          return;
        }
      }
      if (
        value === currentNode.data &&
        currentNode.left !== null &&
        currentNode.right !== null
      ) {
        let successorNode = currentNode.right;
        let nodeParent = currentNode;
        while (successorNode.left !== null) {
          nodeParent = successorNode;
          successorNode = successorNode.left;
        }
        currentNode.data = successorNode.data;
        if (nodeParent === currentNode) {
          currentNode.right = successorNode.right;
          return;
        } else nodeParent.left = successorNode.right;
        return;
      }
      if (value < currentNode.data) {
        parentNode = currentNode;
        currentNode = currentNode.left;
      } else if (value > currentNode.data) {
        parentNode = currentNode;
        currentNode = currentNode.right;
      }
    }
  };
  const levelOrderForEach = (callback) => {
    if (callback === undefined) {
      throw new Error("Callback is needed!");
    }
    let queue = [];
    queue.push(root);
    let currentNode;
    while (queue.length !== 0) {
      currentNode = queue.shift();
      callback(currentNode.data);
      if (currentNode.left !== null) {
        queue.push(currentNode.left);
      }
      if (currentNode.right !== null) {
        queue.push(currentNode.right);
      }
    }
  };

  const levelOrderForEachRecursion = (callback, queue = [root]) => {
    if (callback === undefined) {
      throw new Error("Callback is needed!");
    }
    if (queue.length === 0) {
      return;
    }
    let currentNode = queue.shift();
    callback(currentNode.data);
    if (currentNode.left !== null) {
      queue.push(currentNode.left);
    }
    if (currentNode.right !== null) {
      queue.push(currentNode.right);
    }
    levelOrderForEachRecursion(callback, queue);
  };

  const inOrderForEach = (callback, currentNode = root) => {
    if (callback === undefined) {
      throw new Error("Callback is needed!");
    }
    if (currentNode === null) {
      return;
    }
    inOrderForEach(callback, currentNode.left);
    callback(currentNode.data);
    inOrderForEach(callback, currentNode.right);
  };

  const preOrderForEach = (callback, currentNode = root) => {
    if (callback === undefined) {
      throw new Error("Callback is needed!");
    }
    if (currentNode === null) {
      return;
    }
    callback(currentNode.data);
    preOrderForEach(callback, currentNode.left);
    preOrderForEach(callback, currentNode.right);
  };

  const postOrderForEach = (callback, currentNode = root) => {
    if (callback === undefined) {
      throw new Error("Callback is needed!");
    }
    if (currentNode === null) {
      return;
    }

    postOrderForEach(callback, currentNode.left);
    postOrderForEach(callback, currentNode.right);
    callback(currentNode.data);
  };

  const height = (value) => {
    let currentNode = root;
    let valueNode;
    while (currentNode !== null) {
      if (value === currentNode.data) {
        valueNode = currentNode;
        break;
      } else if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else currentNode = currentNode.right;
    }
    if (currentNode === null) {
      return undefined;
    }
    function heightRecursion(valueNode) {
      if (valueNode === null) {
        return -1;
      }
      const leftHeight = heightRecursion(valueNode.left);
      const rightHeight = heightRecursion(valueNode.right);
      const highest = 1 + Math.max(leftHeight, rightHeight);
      return highest;
    }
    return heightRecursion(valueNode);
  };

  const depth = (value) => {
    let currentNode = root;
    let counter = 0;
    while (currentNode !== null) {
      if (value === currentNode.data) {
        break;
      } else if (value < currentNode.data) {
        currentNode = currentNode.left;
        counter++;
      } else {
        currentNode = currentNode.right;
        counter++;
      }
    }
    if (currentNode === null) {
      return undefined;
    }
    return counter;
  };

  const isBalanced = () => {
    function numberOrFalse(currentNode) {
      if (currentNode === null) {
        return -1;
      }
      const leftHeight = numberOrFalse(currentNode.left);
      const rightHeight = numberOrFalse(currentNode.right);
      if (leftHeight === false || rightHeight === false) {
        return false;
      }
      const leftHighest = 1 + leftHeight;
      const rightHighest = 1 + rightHeight;

      if (leftHighest - rightHighest > 1 || rightHighest - leftHighest > 1) {
        return false;
      } else return Math.max(leftHighest, rightHighest);
    }
    const returnedValue = numberOrFalse(root);
    if (typeof returnedValue === "number") {
      return true;
    } else return false;
  };

  const rebalance = () => {
    if (isBalanced() === true) {
      return;
    }
    let array = [];
    function callbackFunction(element) {
      array.push(element);
    }
    inOrderForEach(callbackFunction);
    root = buildTree(array);
  };

  return {
    get root() {
      return root;
    },
    includes,
    insert,
    deleteItem,
    levelOrderForEach,
    levelOrderForEachRecursion,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    height,
    depth,
    isBalanced,
    rebalance,
  };
}
