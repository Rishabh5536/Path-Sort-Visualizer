import React, { useState, useEffect } from 'react';
import { bfs } from '../algorithms/pathfinding/bfs';
import { dfs } from '../algorithms/pathfinding/dfs';
import { dijkstra } from '../algorithms/pathfinding/dijkstra';
import { astar } from '../algorithms/pathfinding/astar';
import { createGrid, resetGrid, clearWalls, clearGrid } from '../utils/gridUtils';
import './PathfindingVisualizer.css';

const ROWS = 20;
const COLS = 50;

function PathfindingVisualizer() {
  const [grid, setGrid] = useState([]);
  const [startNode, setStartNode] = useState({ row: 10, col: 10 });
  const [endNode, setEndNode] = useState({ row: 10, col: 40 });
  const [isRunning, setIsRunning] = useState(false);
  const [isMousePressed, setIsMousePressed] = useState(false);
  const [wallMode, setWallMode] = useState(false);

  // Initialize grid
  useEffect(() => {
    const newGrid = createGrid(ROWS, COLS);
    newGrid[startNode.row][startNode.col].isStart = true;
    newGrid[endNode.row][endNode.col].isEnd = true;
    setGrid(newGrid);
  }, []);

  // Handle mouse down
  const handleMouseDown = (row, col) => {
    if (isRunning) return;
    
    const node = grid[row][col];
    if (node.isStart || node.isEnd) {
      setWallMode(true);
      setIsMousePressed(true);
      return;
    }

    setIsMousePressed(true);
    const newGrid = [...grid];
    newGrid[row][col].isWall = !newGrid[row][col].isWall;
    setGrid(newGrid);
  };

  // Handle mouse enter (for dragging)
  const handleMouseEnter = (row, col) => {
    if (!isMousePressed || isRunning) return;

    const node = grid[row][col];
    if (node.isStart || node.isEnd) return;

    const newGrid = [...grid];
    newGrid[row][col].isWall = true;
    setGrid(newGrid);
  };

  // Handle mouse up
  const handleMouseUp = () => {
    setIsMousePressed(false);
    setWallMode(false);
  };

  // Reset grid (keep walls)
  const handleReset = () => {
    if (isRunning) return;
    const newGrid = [...grid];
    resetGrid(newGrid);
    setGrid([...newGrid]);
  };

  // Clear walls
  const handleClearWalls = () => {
    if (isRunning) return;
    const newGrid = [...grid];
    clearWalls(newGrid);
    setGrid([...newGrid]);
  };

  // Clear everything
  const handleClearAll = () => {
    if (isRunning) return;
    const newGrid = createGrid(ROWS, COLS);
    newGrid[startNode.row][startNode.col].isStart = true;
    newGrid[endNode.row][endNode.col].isEnd = true;
    setGrid(newGrid);
  };

  // Animate pathfinding
  const animatePathfinding = async (visitedNodesInOrder, shortestPath) => {
    setIsRunning(true);

    // Animate visited nodes
    for (let i = 0; i < visitedNodesInOrder.length; i++) {
      const node = visitedNodesInOrder[i];
      if (!node.isStart && !node.isEnd) {
        setTimeout(() => {
          setGrid(prevGrid => {
            const newGrid = prevGrid.map(row => row.map(n => ({ ...n })));
            newGrid[node.row][node.col].isVisited = true;
            return newGrid;
          });
        }, i * 10);
      }
    }

    // Animate shortest path
    setTimeout(() => {
      for (let i = 0; i < shortestPath.length; i++) {
        const node = shortestPath[i];
        if (!node.isStart && !node.isEnd) {
          setTimeout(() => {
            setGrid(prevGrid => {
              const newGrid = prevGrid.map(row => row.map(n => ({ ...n })));
              newGrid[node.row][node.col].isInPath = true;
              return newGrid;
            });
          }, i * 30);
        }
      }
      setTimeout(() => setIsRunning(false), shortestPath.length * 30);
    }, visitedNodesInOrder.length * 10);
  };

  // Run algorithm
  const handleRunAlgorithm = (algorithmName) => {
    if (isRunning) return;

    // Reset grid
    const newGrid = [...grid];
    resetGrid(newGrid);
    setGrid([...newGrid]);

    // Get start and end nodes
    const start = newGrid[startNode.row][startNode.col];
    const end = newGrid[endNode.row][endNode.col];

    let result;
    switch (algorithmName) {
      case 'bfs':
        result = bfs(newGrid, start, end);
        break;
      case 'dfs':
        result = dfs(newGrid, start, end);
        break;
      case 'dijkstra':
        result = dijkstra(newGrid, start, end);
        break;
      case 'astar':
        result = astar(newGrid, start, end);
        break;
      default:
        return;
    }

    animatePathfinding(result.visitedNodesInOrder, result.shortestPath);
  };

  return (
    <div className="pathfinding-visualizer">
      <div className="pathfinding-controls">
        <button
          className="btn btn-primary"
          onClick={handleReset}
          disabled={isRunning}
        >
          Reset Path
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleClearWalls}
          disabled={isRunning}
        >
          Clear Walls
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleClearAll}
          disabled={isRunning}
        >
          Clear All
        </button>

        <div className="algorithm-buttons">
          <button
            className="btn btn-algorithm"
            onClick={() => handleRunAlgorithm('bfs')}
            disabled={isRunning}
          >
            BFS
          </button>
          <button
            className="btn btn-algorithm"
            onClick={() => handleRunAlgorithm('dfs')}
            disabled={isRunning}
          >
            DFS
          </button>
          <button
            className="btn btn-algorithm"
            onClick={() => handleRunAlgorithm('dijkstra')}
            disabled={isRunning}
          >
            Dijkstra
          </button>
          <button
            className="btn btn-algorithm"
            onClick={() => handleRunAlgorithm('astar')}
            disabled={isRunning}
          >
            A*
          </button>
        </div>
      </div>

      <div className="grid-container">
        <div
          className="grid"
          onMouseLeave={handleMouseUp}
          onMouseUp={handleMouseUp}
        >
          {grid.map((row, rowIdx) => (
            <div key={rowIdx} className="grid-row">
              {row.map((node, nodeIdx) => {
                const { row, col, isStart, isEnd, isWall, isVisited, isInPath } = node;
                let className = 'grid-node';

                if (isStart) className += ' start-node';
                else if (isEnd) className += ' end-node';
                else if (isInPath) className += ' path-node';
                else if (isVisited) className += ' visited-node';
                else if (isWall) className += ' wall-node';

                return (
                  <div
                    key={`${row}-${col}`}
                    className={className}
                    onMouseDown={() => handleMouseDown(row, col)}
                    onMouseEnter={() => handleMouseEnter(row, col)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="pathfinding-info">
        <div className="info-item">
          <div className="info-color start-node"></div>
          <span>Start Node</span>
        </div>
        <div className="info-item">
          <div className="info-color end-node"></div>
          <span>End Node</span>
        </div>
        <div className="info-item">
          <div className="info-color visited-node"></div>
          <span>Visited</span>
        </div>
        <div className="info-item">
          <div className="info-color path-node"></div>
          <span>Shortest Path</span>
        </div>
        <div className="info-item">
          <div className="info-color wall-node"></div>
          <span>Wall</span>
        </div>
      </div>
    </div>
  );
}

export default PathfindingVisualizer;

