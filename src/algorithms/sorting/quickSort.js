/**
 * Quick Sort Algorithm
 * Divide and conquer: picks a pivot, partitions array, recursively sorts sub-arrays
 * Returns array of animation frames for visualization
 */
export function quickSort(array) {
  const animations = [];
  const arr = [...array]; // Create a copy

  /**
   * Partition function: places pivot in correct position
   * Elements smaller than pivot go to left, larger to right
   */
  function partition(low, high) {
    const pivot = arr[high]; // Choose last element as pivot
    let i = low - 1; // Index of smaller element

    // Animation: highlight pivot
    animations.push({
      type: 'pivot',
      index: high
    });

    for (let j = low; j < high; j++) {
      // Animation: compare with pivot
      animations.push({
        type: 'compare',
        indices: [j, high]
      });

      // If current element is smaller than or equal to pivot
      if (arr[j] <= pivot) {
        i++;
        // Animation: swap elements
        animations.push({
          type: 'swap',
          indices: [i, j],
          values: [arr[j], arr[i]]
        });
        [arr[i], arr[j]] = [arr[j], arr[i]];
      } else {
        animations.push({
          type: 'no-swap',
          indices: [j, high]
        });
      }
    }

    // Place pivot in correct position
    animations.push({
      type: 'swap',
      indices: [i + 1, high],
      values: [arr[high], arr[i + 1]]
    });
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

    // Animation: mark pivot as sorted
    animations.push({
      type: 'sorted',
      index: i + 1
    });

    return i + 1; // Return pivot index
  }

  /**
   * Recursive quick sort function
   */
  function quickSortHelper(low, high) {
    if (low < high) {
      // Partition array and get pivot index
      const pivotIndex = partition(low, high);

      // Recursively sort elements before and after partition
      quickSortHelper(low, pivotIndex - 1);
      quickSortHelper(pivotIndex + 1, high);
    } else if (low === high) {
      // Single element is already sorted
      animations.push({
        type: 'sorted',
        index: low
      });
    }
  }

  quickSortHelper(0, arr.length - 1);

  return animations;
}

