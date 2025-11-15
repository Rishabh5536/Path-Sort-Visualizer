/**
 * A* (A-Star) Algorithm
 * Finds shortest path using heuristic function f(n) = g(n) + h(n)
 * g(n) = distance from start, h(n) = heuristic (Manhattan distance to end)
 * Returns visited nodes in order and shortest path
 */
export function astar(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const openSet = [startNode];
  const closedSet = new Set();

  // Initialize gScore and fScore for all nodes
  for (const row of grid) {
    for (const node of row) {
      node.gScore = Infinity;
      node.fScore = Infinity;
    }
  }

  // Start node has gScore 0 and fScore = heuristic
  startNode.gScore = 0;
  startNode.fScore = heuristic(startNode, endNode);

  while (openSet.length > 0) {
    // Get node with lowest fScore
    sortNodesByFScore(openSet);
    const currentNode = openSet.shift();

    // If current node is a wall, skip it
    if (currentNode.isWall) continue;

    // Mark node as visited
    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);
    closedSet.add(`${currentNode.row}-${currentNode.col}`);

    // If we reached the end node, reconstruct and return path
    if (currentNode === endNode) {
      const shortestPath = getShortestPath(startNode, endNode);
      return { visitedNodesInOrder, shortestPath };
    }

    // Explore neighbors
    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row}-${neighbor.col}`;

      // Skip if neighbor is wall or already evaluated
      if (neighbor.isWall || closedSet.has(neighborKey)) {
        continue;
      }

      // Calculate tentative gScore
      const tentativeGScore = currentNode.gScore + 1;

      // If this path to neighbor is better
      if (tentativeGScore < neighbor.gScore) {
        neighbor.previousNode = currentNode;
        neighbor.gScore = tentativeGScore;
        neighbor.fScore = neighbor.gScore + heuristic(neighbor, endNode);

        // Add neighbor to open set if not already there
        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
        }
      }
    }
  }

  // No path found
  const shortestPath = [];
  return { visitedNodesInOrder, shortestPath };
}

/**
 * Heuristic function: Manhattan distance
 * h(n) = |x1 - x2| + |y1 - y2|
 */
function heuristic(nodeA, nodeB) {
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
}

/**
 * Sort nodes by fScore (for priority queue simulation)
 */
function sortNodesByFScore(nodes) {
  nodes.sort((nodeA, nodeB) => nodeA.fScore - nodeB.fScore);
}

/**
 * Get neighbors of a node
 */
function getNeighbors(node, grid) {
  const neighbors = [];
  const { row, col } = node;

  // Directions: up, right, down, left
  const directions = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1]  // left
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (
      newRow >= 0 &&
      newRow < grid.length &&
      newCol >= 0 &&
      newCol < grid[0].length
    ) {
      neighbors.push(grid[newRow][newCol]);
    }
  }

  return neighbors;
}

/**
 * Reconstruct shortest path from start to end
 */
function getShortestPath(startNode, endNode) {
  const shortestPath = [];
  let currentNode = endNode;

  while (currentNode !== null && currentNode !== undefined) {
    shortestPath.unshift(currentNode);
    currentNode = currentNode.previousNode;
    if (currentNode === startNode) {
      shortestPath.unshift(startNode);
      break;
    }
  }

  return shortestPath;
}

