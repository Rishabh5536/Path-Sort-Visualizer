import React from 'react';
import PathfindingVisualizer from '../components/PathfindingVisualizer';

function Pathfinding() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Pathfinding Visualizer</h1>
        <p>Explore pathfinding algorithms on an interactive grid</p>
      </div>
      <PathfindingVisualizer />
    </div>
  );
}

export default Pathfinding;

