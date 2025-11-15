import React, { useState, useEffect } from 'react';
import { bubbleSort } from '../algorithms/sorting/bubbleSort';
import { mergeSort } from '../algorithms/sorting/mergeSort';
import { quickSort } from '../algorithms/sorting/quickSort';
import './SortingVisualizer.css';

function SortingVisualizer() {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [isSorting, setIsSorting] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState(null);

  // Generate random array
  const generateArray = () => {
    const newArray = [];
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * 500) + 10);
    }
    setArray(newArray);
    setCurrentAnimation(null);
  };

  // Initialize array on mount
  useEffect(() => {
    generateArray();
  }, [arraySize]);

  // Animate sorting algorithm
  const animateSort = (animations, algorithmName) => {
    setIsSorting(true);
    const arrayBars = document.getElementsByClassName('array-bar');
    const newArray = [...array];

    for (let i = 0; i < animations.length; i++) {
      setTimeout(() => {
        const animation = animations[i];

        if (animation.type === 'compare') {
          // Highlight bars being compared
          arrayBars[animation.indices[0]].style.backgroundColor = '#ff6b6b';
          arrayBars[animation.indices[1]].style.backgroundColor = '#ff6b6b';
        } else if (animation.type === 'swap' || animation.type === 'merge') {
          // Swap or merge bars
          if (animation.type === 'swap') {
            [newArray[animation.indices[0]], newArray[animation.indices[1]]] = 
              [animation.values[0], animation.values[1]];
          } else {
            newArray[animation.to] = animation.value;
          }
          setArray([...newArray]);
          
          // Reset colors
          if (animation.indices) {
            arrayBars[animation.indices[0]].style.backgroundColor = '#667eea';
            arrayBars[animation.indices[1]].style.backgroundColor = '#667eea';
          }
        } else if (animation.type === 'no-swap') {
          // Reset colors if no swap
          arrayBars[animation.indices[0]].style.backgroundColor = '#667eea';
          arrayBars[animation.indices[1]].style.backgroundColor = '#667eea';
        } else if (animation.type === 'sorted') {
          // Mark bar as sorted
          arrayBars[animation.index].style.backgroundColor = '#51cf66';
        } else if (animation.type === 'pivot') {
          // Highlight pivot
          arrayBars[animation.index].style.backgroundColor = '#ffd43b';
        }

        // Reset all bars to default color after comparison
        if (i < animations.length - 1) {
          setTimeout(() => {
            for (let j = 0; j < arrayBars.length; j++) {
              if (arrayBars[j].style.backgroundColor !== '#51cf66') {
                arrayBars[j].style.backgroundColor = '#667eea';
              }
            }
          }, speed / 2);
        }

        // Mark as complete
        if (i === animations.length - 1) {
          setIsSorting(false);
          setCurrentAnimation(null);
        }
      }, i * speed);
    }
  };

  // Handle algorithm selection
  const handleSort = (algorithmName) => {
    if (isSorting) return;

    let animations = [];
    const arrayCopy = [...array];

    switch (algorithmName) {
      case 'bubble':
        animations = bubbleSort(arrayCopy);
        break;
      case 'merge':
        animations = mergeSort(arrayCopy);
        break;
      case 'quick':
        animations = quickSort(arrayCopy);
        break;
      default:
        return;
    }

    setCurrentAnimation(algorithmName);
    animateSort(animations, algorithmName);
  };

  return (
    <div className="sorting-visualizer">
      <div className="sorting-controls">
        <button 
          className="btn btn-primary" 
          onClick={generateArray}
          disabled={isSorting}
        >
          Generate New Array
        </button>
        
        <div className="control-group">
          <label>Array Size: {arraySize}</label>
          <input
            type="range"
            min="10"
            max="100"
            value={arraySize}
            onChange={(e) => setArraySize(Number(e.target.value))}
            disabled={isSorting}
          />
        </div>

        <div className="control-group">
          <label>Speed: {speed}ms</label>
          <input
            type="range"
            min="10"
            max="200"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isSorting}
          />
        </div>

        <div className="algorithm-buttons">
          <button
            className={`btn btn-algorithm ${currentAnimation === 'bubble' ? 'active' : ''}`}
            onClick={() => handleSort('bubble')}
            disabled={isSorting}
          >
            Bubble Sort
          </button>
          <button
            className={`btn btn-algorithm ${currentAnimation === 'merge' ? 'active' : ''}`}
            onClick={() => handleSort('merge')}
            disabled={isSorting}
          >
            Merge Sort
          </button>
          <button
            className={`btn btn-algorithm ${currentAnimation === 'quick' ? 'active' : ''}`}
            onClick={() => handleSort('quick')}
            disabled={isSorting}
          >
            Quick Sort
          </button>
        </div>
      </div>

      <div className="array-container">
        {array.map((value, index) => (
          <div
            key={index}
            className="array-bar"
            style={{
              height: `${value}px`,
              width: `${100 / arraySize}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default SortingVisualizer;

