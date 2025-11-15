import React, { useState, useEffect, useRef } from 'react';
import { generateRandomTree, calculateNodePositions } from '../algorithms/trees/treeGenerator';
import {
  preorderTraversal,
  inorderTraversal,
  postorderTraversal,
  levelOrderTraversal
} from '../algorithms/trees/traversals';
import './TreeVisualizer.css';

function TreeVisualizer() {
  const [tree, setTree] = useState(null);
  const [traversalSteps, setTraversalSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [traversalType, setTraversalType] = useState(null);
  const svgRef = useRef(null);

  // Generate new tree
  const generateTree = () => {
    const newTree = generateRandomTree(4, 0.7);
    if (newTree) {
      calculateNodePositions(newTree, 1200, 120, 100);
      setTree(newTree);
      setTraversalSteps([]);
      setCurrentStep(0);
      setIsAnimating(false);
      setTraversalType(null);
    }
  };

  // Initialize tree on mount
  useEffect(() => {
    generateTree();
  }, []);

  // Animate traversal
  const animateTraversal = (steps, type) => {
    if (isAnimating) return;

    setIsAnimating(true);
    setTraversalType(type);
    setTraversalSteps(steps);
    setCurrentStep(0);

    // Reset all nodes
    const resetNodes = () => {
      if (!tree) return;
      const resetNode = (node) => {
        if (!node) return;
        node.isVisited = false;
        node.isCurrent = false;
        resetNode(node.left);
        resetNode(node.right);
      };
      resetNode(tree);
      setTree({ ...tree });
    };

    resetNodes();

    // Animate each step
    steps.forEach((node, index) => {
      setTimeout(() => {
        setCurrentStep(index);
        node.isVisited = true;
        node.isCurrent = true;
        setTree({ ...tree });

        // Remove current highlight after a short delay
        setTimeout(() => {
          node.isCurrent = false;
          setTree({ ...tree });
        }, 300);

        if (index === steps.length - 1) {
          setTimeout(() => {
            setIsAnimating(false);
          }, 500);
        }
      }, index * 500);
    });
  };

  // Handle traversal button click
  const handleTraversal = (type) => {
    if (!tree || isAnimating) return;

    let steps = [];
    switch (type) {
      case 'preorder':
        steps = preorderTraversal(tree);
        break;
      case 'inorder':
        steps = inorderTraversal(tree);
        break;
      case 'postorder':
        steps = postorderTraversal(tree);
        break;
      case 'levelorder':
        steps = levelOrderTraversal(tree);
        break;
      default:
        return;
    }

    animateTraversal(steps, type);
  };

  // Render tree node
  const renderNode = (node, parentX, parentY) => {
    if (!node) return null;

    const elements = [];

    // Draw line to parent
    if (parentX !== null && parentY !== null) {
      elements.push(
        <line
          key={`line-${node.id}`}
          x1={parentX}
          y1={parentY}
          x2={node.x}
          y2={node.y}
          stroke="#667eea"
          strokeWidth="2"
        />
      );
    }

    // Determine node color based on state
    let nodeColor = '#667eea';
    if (node.isCurrent) {
      nodeColor = '#ff6b6b';
    } else if (node.isVisited) {
      nodeColor = '#51cf66';
    }

    // Draw node circle
    elements.push(
      <g key={`node-${node.id}`}>
        <circle
          cx={node.x}
          cy={node.y}
          r="25"
          fill={nodeColor}
          stroke="white"
          strokeWidth="3"
          className="tree-node"
        />
        <text
          x={node.x}
          y={node.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          {node.value}
        </text>
      </g>
    );

    // Recursively render children
    if (node.left) {
      elements.push(...renderNode(node.left, node.x, node.y));
    }
    if (node.right) {
      elements.push(...renderNode(node.right, node.x, node.y));
    }

    return elements;
  };

  return (
    <div className="tree-visualizer">
      <div className="tree-controls">
        <button
          className="btn btn-primary"
          onClick={generateTree}
          disabled={isAnimating}
        >
          Generate New Tree
        </button>

        <div className="traversal-buttons">
          <button
            className={`btn btn-algorithm ${traversalType === 'preorder' ? 'active' : ''}`}
            onClick={() => handleTraversal('preorder')}
            disabled={isAnimating || !tree}
          >
            Preorder
          </button>
          <button
            className={`btn btn-algorithm ${traversalType === 'inorder' ? 'active' : ''}`}
            onClick={() => handleTraversal('inorder')}
            disabled={isAnimating || !tree}
          >
            Inorder
          </button>
          <button
            className={`btn btn-algorithm ${traversalType === 'postorder' ? 'active' : ''}`}
            onClick={() => handleTraversal('postorder')}
            disabled={isAnimating || !tree}
          >
            Postorder
          </button>
          <button
            className={`btn btn-algorithm ${traversalType === 'levelorder' ? 'active' : ''}`}
            onClick={() => handleTraversal('levelorder')}
            disabled={isAnimating || !tree}
          >
            Level Order
          </button>
        </div>
      </div>

      {tree && (
        <div className="tree-container">
          <svg
            ref={svgRef}
            width="100%"
            height="600"
            viewBox="0 0 1200 600"
            className="tree-svg"
          >
            {renderNode(tree, null, null)}
          </svg>
        </div>
      )}

      {isAnimating && traversalSteps.length > 0 && (
        <div className="traversal-info">
          <div className="traversal-progress">
            Step {currentStep + 1} of {traversalSteps.length}
          </div>
          <div className="traversal-values">
            {traversalSteps.slice(0, currentStep + 1).map((node, idx) => (
              <span key={idx} className="traversal-value">
                {node.value}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TreeVisualizer;

