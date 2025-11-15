# DSA Visualizer

A comprehensive React application for visualizing Data Structures and Algorithms with beautiful animations.

## Features

### 🔹 Sorting Visualizer
- **Bubble Sort**: Watch adjacent elements swap in real-time
- **Merge Sort**: See the divide-and-conquer approach
- **Quick Sort**: Visualize pivot selection and partitioning
- Adjustable array size and animation speed

### 🔹 Pathfinding Visualizer
- **BFS** (Breadth-First Search)
- **DFS** (Depth-First Search)
- **Dijkstra's Algorithm**
- **A\* Algorithm** with Manhattan heuristic
- Interactive grid: draw walls, set start/end nodes

### 🔹 Tree Traversal Visualizer
- **Preorder Traversal**: Root → Left → Right
- **Inorder Traversal**: Left → Root → Right
- **Postorder Traversal**: Left → Right → Root
- **Level Order Traversal**: Level by level (BFS)
- Randomly generated binary trees

## Installation

```bash
npm install
```

## Running the Project

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  algorithms/
    sorting/
      bubbleSort.js
      mergeSort.js
      quickSort.js
    pathfinding/
      bfs.js
      dfs.js
      dijkstra.js
      astar.js
    trees/
      traversals.js
      treeGenerator.js
  components/
    SortingVisualizer.jsx
    PathfindingVisualizer.jsx
    TreeVisualizer.jsx
    Navbar.jsx
    Controls.jsx
  pages/
    Home.jsx
    Sorting.jsx
    Pathfinding.jsx
    Trees.jsx
  utils/
    animations.js
    gridUtils.js
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Modern CSS** - Flexbox, Grid, Animations

## License

MIT

