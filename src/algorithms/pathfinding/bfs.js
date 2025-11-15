/**
 * Breadth-First Search (BFS) Algorithm
 * Explores all nodes at current depth before moving to next level
 * Uses queue data structure
 * Returns visited nodes in order and shortest path
 */
export function bfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const queue = [startNode];
  const visited = new Set();
  const parentMap = new Map();

  startNode.isVisited = true;
  visited.add(`${startNode.row}-${startNode.col}`);

  // Directions: up, right, down, left
  const directions = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1]  // left
  ];

  while (queue.length > 0) {
    const currentNode = queue.shift();
    visitedNodesInOrder.push(currentNode);

    // If we reached the end node, reconstruct and return path
    if (currentNode === endNode) {
      const shortestPath = getShortestPath(parentMap, startNode, endNode);
      return { visitedNodesInOrder, shortestPath };
    }

    // Explore all neighbors
    for (const [dr, dc] of directions) {
      const newRow = currentNode.row + dr;
      const newCol = currentNode.col + dc;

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
        if (!neighbor.isWall && !visited.has(neighborKey)) {
          neighbor.isVisited = true;
          neighbor.previousNode = currentNode;
          visited.add(neighborKey);
          queue.push(neighbor);
          parentMap.set(neighbor, currentNode);
        }
      }
    }
  }

  // No path found
  const shortestPath = [];
  return { visitedNodesInOrder, shortestPath };
}

/**
 * Reconstruct shortest path from parent map
 */
function getShortestPath(parentMap, startNode, endNode) {
  const shortestPath = [];
  let currentNode = endNode;

  while (currentNode !== null && currentNode !== undefined) {
    shortestPath.unshift(currentNode);
    currentNode = currentNode.previousNode || parentMap.get(currentNode);
    if (currentNode === startNode) {
      shortestPath.unshift(startNode);
      break;
    }
  }

  return shortestPath;
}

