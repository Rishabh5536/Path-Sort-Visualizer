import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="hero-title">DSA Visualizer</h1>
        <p className="hero-subtitle">
          Visualize and understand data structures and algorithms through interactive animations
        </p>
      </div>

      <div className="home-cards">
        <Link to="/sorting" className="home-card">
          <div className="card-icon">📊</div>
          <h2 className="card-title">Sorting Visualizer</h2>
          <p className="card-description">
            Watch sorting algorithms in action. Compare Bubble Sort, Merge Sort, and Quick Sort
            with step-by-step animations.
          </p>
          <div className="card-features">
            <span className="feature-tag">Bubble Sort</span>
            <span className="feature-tag">Merge Sort</span>
            <span className="feature-tag">Quick Sort</span>
          </div>
        </Link>

        <Link to="/pathfinding" className="home-card">
          <div className="card-icon">🗺️</div>
          <h2 className="card-title">Pathfinding Visualizer</h2>
          <p className="card-description">
            Explore pathfinding algorithms on an interactive grid. Draw walls, set start and end
            points, and find the shortest path.
          </p>
          <div className="card-features">
            <span className="feature-tag">BFS</span>
            <span className="feature-tag">DFS</span>
            <span className="feature-tag">Dijkstra</span>
            <span className="feature-tag">A*</span>
          </div>
        </Link>

        <Link to="/trees" className="home-card">
          <div className="card-icon">🌳</div>
          <h2 className="card-title">Tree Traversal Visualizer</h2>
          <p className="card-description">
            Visualize binary tree traversals. See how Preorder, Inorder, Postorder, and Level Order
            traversal algorithms work.
          </p>
          <div className="card-features">
            <span className="feature-tag">Preorder</span>
            <span className="feature-tag">Inorder</span>
            <span className="feature-tag">Postorder</span>
            <span className="feature-tag">Level Order</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Home;

