/**
 * Merge Sort Algorithm
 * Divide and conquer: splits array into halves, sorts them, then merges
 * Returns array of animation frames for visualization
 */
export function mergeSort(array) {
  const animations = [];
  const arr = [...array]; // Create a copy

  // Helper function to merge two sorted halves
  function merge(left, right, leftStart, rightStart) {
    const merged = [];
    let leftIndex = 0;
    let rightIndex = 0;
    let currentIndex = leftStart;

    // Compare elements from both halves and merge in sorted order
    while (leftIndex < left.length && rightIndex < right.length) {
      // Animation: compare elements
      animations.push({
        type: 'compare',
        indices: [leftStart + leftIndex, rightStart + rightIndex]
      });

      if (left[leftIndex] <= right[rightIndex]) {
        merged.push(left[leftIndex]);
        // Animation: move element from left half
        animations.push({
          type: 'merge',
          from: leftStart + leftIndex,
          to: currentIndex,
          value: left[leftIndex]
        });
        leftIndex++;
      } else {
        merged.push(right[rightIndex]);
        // Animation: move element from right half
        animations.push({
          type: 'merge',
          from: rightStart + rightIndex,
          to: currentIndex,
          value: right[rightIndex]
        });
        rightIndex++;
      }
      currentIndex++;
    }

    // Add remaining elements from left half
    while (leftIndex < left.length) {
      merged.push(left[leftIndex]);
      animations.push({
        type: 'merge',
        from: leftStart + leftIndex,
        to: currentIndex,
        value: left[leftIndex]
      });
      leftIndex++;
      currentIndex++;
    }

    // Add remaining elements from right half
    while (rightIndex < right.length) {
      merged.push(right[rightIndex]);
      animations.push({
        type: 'merge',
        from: rightStart + rightIndex,
        to: currentIndex,
        value: right[rightIndex]
      });
      rightIndex++;
      currentIndex++;
    }

    return merged;
  }

  // Recursive merge sort function
  function mergeSortHelper(start, end) {
    if (start >= end) {
      return [arr[start]];
    }

    const mid = Math.floor((start + end) / 2);

    // Recursively sort left and right halves
    const left = mergeSortHelper(start, mid);
    const leftStart = start;
    const right = mergeSortHelper(mid + 1, end);
    const rightStart = mid + 1;

    // Merge the sorted halves
    const merged = merge(left, right, leftStart, rightStart);

    // Update the original array with merged values
    for (let i = 0; i < merged.length; i++) {
      arr[start + i] = merged[i];
    }

    return merged;
  }

  mergeSortHelper(0, arr.length - 1);

  // Mark all elements as sorted at the end
  for (let i = 0; i < arr.length; i++) {
    animations.push({
      type: 'sorted',
      index: i
    });
  }

  return animations;
}

