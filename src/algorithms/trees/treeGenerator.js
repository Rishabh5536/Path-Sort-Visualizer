/**
 * Binary Tree Generator
 * Creates a random binary tree structure for visualization
 */

/**
 * Node class for binary tree
 */
export class TreeNode {
  constructor(value, x = 0, y = 0) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = x; // X position for visualization
    this.y = y; // Y position for visualization
    this.id = Math.random().toString(36).substr(2, 9); // Unique ID
  }
}

/**
 * Generate a random binary tree
 * @param {number} maxDepth - Maximum depth of the tree
 * @param {number} fillProbability - Probability of a node having children (0-1)
 * @returns {TreeNode} Root node of the generated tree
 */
export function generateRandomTree(maxDepth = 4, fillProbability = 0.7) {
  if (maxDepth === 0) return null;

  // Random value between 1 and 99
  const value = Math.floor(Math.random() * 99) + 1;
  const root = new TreeNode(value);

  // Recursively generate left and right subtrees
  if (Math.random() < fillProbability) {
    root.left = generateRandomTree(maxDepth - 1, fillProbability);
  }
  if (Math.random() < fillProbability) {
    root.right = generateRandomTree(maxDepth - 1, fillProbability);
  }

  return root;
}

/**
 * Calculate positions for all nodes in the tree for visualization
 * Uses a simple layout algorithm
 * @param {TreeNode} root - Root node of the tree
 * @param {number} width - Width of the canvas/container
 * @param {number} nodeSpacing - Horizontal spacing between nodes
 * @param {number} levelHeight - Vertical spacing between levels
 */
export function calculateNodePositions(root, width = 1200, nodeSpacing = 120, levelHeight = 100) {
  if (!root) return;

  // Calculate tree depth
  const depth = getTreeDepth(root);

  // Calculate positions using recursive layout
  const startX = width / 2;
  const startY = 50;

  layoutTree(root, startX, startY, nodeSpacing, levelHeight, depth);
}

/**
 * Get the maximum depth of the tree
 */
function getTreeDepth(node) {
  if (!node) return 0;
  return 1 + Math.max(getTreeDepth(node.left), getTreeDepth(node.right));
}

/**
 * Layout tree nodes recursively
 * Uses a simple approach: calculate offset based on depth
 */
function layoutTree(node, x, y, nodeSpacing, levelHeight, depth) {
  if (!node) return;

  node.x = x;
  node.y = y;

  if (depth <= 1) return; // No more levels to layout

  // Calculate offset based on depth - exponential spacing
  const offset = Math.pow(2, depth - 2) * nodeSpacing;

  if (node.left) {
    layoutTree(node.left, x - offset, y + levelHeight, nodeSpacing, levelHeight, depth - 1);
  }
  if (node.right) {
    layoutTree(node.right, x + offset, y + levelHeight, nodeSpacing, levelHeight, depth - 1);
  }
}

