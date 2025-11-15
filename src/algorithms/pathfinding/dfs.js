/**
 * Depth-First Search (DFS) Algorithm
 * Explores as far as possible along each branch before backtracking
 * Uses recursion (stack) data structure
 * Returns visited nodes in order and path found
 */
export function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const visited = new Set();
  let found = false;

  // Directions: up, right, down, left
  const directions = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1]  // left
  ];

  /**
   * Recursive DFS function
   */
  function dfsHelper(node) {
    if (found || !node) return;

    // Mark node as visited
    node.isVisited = true;
    visitedNodesInOrder.push(node);
    visited.add(`${node.row}-${node.col}`);

    // If we reached the end node
    if (node === endNode) {
      found = true;
      return;
    }

    // Explore all neighbors
    for (const [dr, dc] of directions) {
      const newRow = node.row + dr;
      const newCol = node.col + dc;

      // Check if neighbor is valid
      if (
        newRow >= 0 &&
        newRow < grid.length &&
        newCol >= 0 &&
        newCol < grid[0].length
      ) {
        const neighbor = grid[newRow][newCol];
        const neighborKey = `${neighbor.row}-${neighbor.col}`;

        // If neighbor is not a wall and not visited
        if (!neighbor.isWall && !visited.has(neighborKey) && !found) {
          neighbor.previousNode = node;
          dfsHelper(neighbor);
        }
      }
    }
  }

  dfsHelper(startNode);

  // Reconstruct path
  const shortestPath = [];
  if (found) {
    let currentNode = endNode;
    while (currentNode !== null && currentNode !== undefined) {
      shortestPath.unshift(currentNode);
      currentNode = currentNode.previousNode;
      if (currentNode === startNode) {
        shortestPath.unshift(startNode);
        break;
      }
    }
  }

  return { visitedNodesInOrder, shortestPath };
}

