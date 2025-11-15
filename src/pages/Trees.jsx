import React from 'react';
import TreeVisualizer from '../components/TreeVisualizer';

function Trees() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Tree Traversal Visualizer</h1>
        <p>Visualize binary tree traversal algorithms</p>
      </div>
      <TreeVisualizer />
    </div>
  );
}

export default Trees;

