import React from 'react';
import SortingVisualizer from '../components/SortingVisualizer';

function Sorting() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Sorting Visualizer</h1>
        <p>Visualize how different sorting algorithms work step by step</p>
      </div>
      <SortingVisualizer />
    </div>
  );
}

export default Sorting;

