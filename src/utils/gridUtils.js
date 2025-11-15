/**
 * Grid Utilities
 * Helper functions for pathfinding grid operations
 */

/**
 * Create a grid of nodes for pathfinding
 * @param {number} rows - Number of rows
 * @param {number} cols - Number of columns
 * @returns {Array} 2D array of node objects
 */
export function createGrid(rows, cols) {
  const grid = [];

  for (let row = 0; row < rows; row++) {
    const currentRow = [];
    for (let col = 0; col < cols; col++) {
      currentRow.push({
        row,
        col,
        isStart: false,
        isEnd: false,
        isWall: false,
        isVisited: false,
        distance: Infinity,
        previousNode: null,
        gScore: Infinity,
        fScore: Infinity
      });
    }
    grid.push(currentRow);
  }

  return grid;
}

/**
 * Reset grid: clear visited nodes and paths but keep walls
 * @param {Array} grid - Grid to reset
 */
export function resetGrid(grid) {
  for (const row of grid) {
    for (const node of row) {
      node.isVisited = false;
      node.distance = Infinity;
      node.previousNode = null;
      node.gScore = Infinity;
      node.fScore = Infinity;
    }
  }
}

/**
 * Clear all walls from grid
 * @param {Array} grid - Grid to clear
 */
export function clearWalls(grid) {
  for (const row of grid) {
    for (const node of row) {
      if (!node.isStart && !node.isEnd) {
        node.isWall = false;
      }
    }
  }
}

/**
 * Clear everything from grid (walls, visited, paths)
 * @param {Array} grid - Grid to clear
 */
export function clearGrid(grid) {
  for (const row of grid) {
    for (const node of row) {
      node.isWall = false;
      node.isVisited = false;
      node.distance = Infinity;
      node.previousNode = null;
      node.gScore = Infinity;
      node.fScore = Infinity;
    }
  }
}

