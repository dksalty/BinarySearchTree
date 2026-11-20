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
  return {
    root,
    includes,
    insert,
    deleteItem,
    levelOrderForEach,
    levelOrderForEachRecursion,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
  };
}
