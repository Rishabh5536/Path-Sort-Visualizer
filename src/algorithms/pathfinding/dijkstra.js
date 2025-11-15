/**
 * Dijkstra's Algorithm
 * Finds shortest path from start to end node
 * Uses priority queue (min-heap) based on distance
 * Returns visited nodes in order and shortest path
 */
export function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const unvisitedNodes = getAllNodes(grid);

  // Initialize distances: start node has distance 0, others have Infinity
  startNode.distance = 0;

  while (unvisitedNodes.length > 0) {
    // Sort nodes by distance (priority queue simulation)
    sortNodesByDistance(unvisitedNodes);

    // Get node with smallest distance
    const closestNode = unvisitedNodes.shift();

    // If closest node is a wall, skip it
    if (closestNode.isWall) continue;

    // If closest node has distance of Infinity, we're stuck
    if (closestNode.distance === Infinity) {
      const shortestPath = [];
      return { visitedNodesInOrder, shortestPath };
    }

    // Mark node as visited
    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    // If we reached the end node, reconstruct and return path
    if (closestNode === endNode) {
      const shortestPath = getShortestPath(startNode, endNode);
      return { visitedNodesInOrder, shortestPath };
    }

    // Update distances of unvisited neighbors
    updateUnvisitedNeighbors(closestNode, grid);
  }

  // No path found
  const shortestPath = [];
  return { visitedNodesInOrder, shortestPath };
}

/**
 * Get all nodes from grid
 */
function getAllNodes(grid) {
  const nodes = [];
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node);
    }
  }
  return nodes;
}

/**
 * Sort nodes by distance (for priority queue simulation)
 */
function sortNodesByDistance(unvisitedNodes) {
  unvisitedNodes.sort((nodeA, nodeB) => nodeA.distance - nodeB.distance);
}

/**
 * Update distances of neighboring nodes
 */
function updateUnvisitedNeighbors(node, grid) {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid);
  for (const neighbor of unvisitedNeighbors) {
    // Each edge has weight 1
    neighbor.distance = node.distance + 1;
    neighbor.previousNode = node;
  }
}

/**
 * Get unvisited neighbors of a node
 */
function getUnvisitedNeighbors(node, grid) {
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
      const neighbor = grid[newRow][newCol];
      if (!neighbor.isVisited && !neighbor.isWall) {
        neighbors.push(neighbor);
      }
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

