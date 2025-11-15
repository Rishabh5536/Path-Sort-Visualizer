/**
 * Tree Traversal Algorithms
 * Returns animation steps for visualizing tree traversals
 */

/**
 * Preorder Traversal: Root -> Left -> Right
 * Returns array of nodes in traversal order
 */
export function preorderTraversal(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    
    result.push(node);
    traverse(node.left);
    traverse(node.right);
  }
  
  traverse(root);
  return result;
}

/**
 * Inorder Traversal: Left -> Root -> Right
 * Returns array of nodes in traversal order
 */
export function inorderTraversal(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    
    traverse(node.left);
    result.push(node);
    traverse(node.right);
  }
  
  traverse(root);
  return result;
}

/**
 * Postorder Traversal: Left -> Right -> Root
 * Returns array of nodes in traversal order
 */
export function postorderTraversal(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    
    traverse(node.left);
    traverse(node.right);
    result.push(node);
  }
  
  traverse(root);
  return result;
}

/**
 * Level Order Traversal (BFS): Level by level from top to bottom
 * Returns array of nodes in traversal order
 */
export function levelOrderTraversal(root) {
  if (!root) return [];
  
  const result = [];
  const queue = [root];
  
  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);
    
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  
  return result;
}

