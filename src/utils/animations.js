/**
 * Animation Utilities
 * Helper functions for managing animations
 */

/**
 * Sleep function for delaying animations
 * @param {number} ms - Milliseconds to sleep
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Animate array of steps with a callback
 * @param {Array} steps - Array of animation steps
 * @param {Function} callback - Function to call for each step
 * @param {number} delay - Delay between steps in milliseconds
 */
export async function animateSteps(steps, callback, delay = 50) {
  for (let i = 0; i < steps.length; i++) {
    await sleep(delay);
    callback(steps[i], i);
  }
}

