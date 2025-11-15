/**
 * Bubble Sort Algorithm
 * Compares adjacent elements and swaps them if they are in wrong order
 * Returns array of animation frames for visualization
 */
export function bubbleSort(array) {
  const animations = [];
  const n = array.length;
  const arr = [...array]; // Create a copy to avoid mutating original

  // Outer loop for passes
  for (let i = 0; i < n - 1; i++) {
    // Inner loop for comparisons
    for (let j = 0; j < n - i - 1; j++) {
      // Animation: compare two elements
      animations.push({
        type: 'compare',
        indices: [j, j + 1]
      });

      // If elements are in wrong order, swap them
      if (arr[j] > arr[j + 1]) {
        // Animation: swap elements
        animations.push({
          type: 'swap',
          indices: [j, j + 1],
          values: [arr[j + 1], arr[j]]
        });

        // Perform swap
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      } else {
        // Animation: no swap needed
        animations.push({
          type: 'no-swap',
          indices: [j, j + 1]
        });
      }
    }

    // Mark the last element as sorted after each pass
    animations.push({
      type: 'sorted',
      index: n - i - 1
    });
  }

  // Mark first element as sorted
  animations.push({
    type: 'sorted',
    index: 0
  });

  return animations;
}

