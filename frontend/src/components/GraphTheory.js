// components/GraphTheory.js
import React, { useState } from "react";

const GraphTheory = ({ onUpdate }) => {
  const [graphData, setGraphData] = useState({
    intersections: ["A", "B", "C", "D", "E"],
    roads: [
      { from: "A", to: "B", weight: 5 },
      { from: "B", to: "C", weight: 3 },
      { from: "C", to: "D", weight: 7 },
      { from: "D", to: "E", weight: 4 },
      { from: "A", to: "C", weight: 8 },
      { from: "B", to: "E", weight: 10 },
    ],
  });

  // Graph Coloring for Traffic Signals
  const optimizeSignals = () => {
    const graph = {};
    graphData.intersections.forEach((node) => {
      graph[node] = [];
    });

    graphData.roads.forEach((road) => {
      graph[road.from].push(road.to);
      graph[road.to].push(road.from);
    });

    const colors = {};
    const availableColors = ["Red", "Green", "Yellow", "Blue"];

    graphData.intersections.forEach((node) => {
      const neighborColors = new Set();
      graph[node].forEach((neighbor) => {
        if (colors[neighbor]) {
          neighborColors.add(colors[neighbor]);
        }
      });

      for (const color of availableColors) {
        if (!neighborColors.has(color)) {
          colors[node] = color;
          break;
        }
      }
    });

    return colors;
  };

  // Shortest Path Algorithm (Dijkstra)
  const findShortestPath = (start, end) => {
    const graph = {};
    graphData.intersections.forEach((node) => {
      graph[node] = {};
    });

    graphData.roads.forEach((road) => {
      graph[road.from][road.to] = road.weight;
      graph[road.to][road.from] = road.weight;
    });

    const distances = {};
    const previous = {};
    const nodes = new Set(graphData.intersections);

    graphData.intersections.forEach((node) => {
      distances[node] = Infinity;
    });
    distances[start] = 0;

    while (nodes.size) {
      let smallest = null;
      nodes.forEach((node) => {
        if (smallest === null || distances[node] < distances[smallest]) {
          smallest = node;
        }
      });

      if (distances[smallest] === Infinity) break;

      nodes.delete(smallest);

      for (const neighbor in graph[smallest]) {
        const alt = distances[smallest] + graph[smallest][neighbor];
        if (alt < distances[neighbor]) {
          distances[neighbor] = alt;
          previous[neighbor] = smallest;
        }
      }
    }

    const path = [];
    let current = end;
    while (current) {
      path.unshift(current);
      current = previous[current];
    }

    return { path, distance: distances[end] };
  };

  // Minimum Spanning Tree for Road Network
  const findMST = () => {
    const roads = [...graphData.roads].sort((a, b) => a.weight - b.weight);
    const parent = {};

    graphData.intersections.forEach((node) => {
      parent[node] = node;
    });

    const find = (x) => {
      if (parent[x] !== x) {
        parent[x] = find(parent[x]);
      }
      return parent[x];
    };

    const union = (x, y) => {
      parent[find(x)] = find(y);
    };

    const mst = [];
    roads.forEach((road) => {
      if (find(road.from) !== find(road.to)) {
        union(road.from, road.to);
        mst.push(road);
      }
    });

    return mst;
  };

  const [results, setResults] = useState({});

  const runGraphAlgorithms = () => {
    const signalColors = optimizeSignals();
    const shortestPath = findShortestPath("A", "E");
    const mst = findMST();

    const graphResults = {
      signalColors,
      shortestPath,
      mst,
      totalRoads: graphData.roads.length,
      mstRoads: mst.length,
    };

    setResults(graphResults);
    onUpdate(graphResults);
  };

  return (
    <div className="component-card">
      <div className="component-header">
        <h2>Graph Theory Applications</h2>
        <span className="unit-badge">Unit IV: Graph Theory</span>
      </div>

      <div className="graph-data">
        <h4>Road Network:</h4>
        <div>Intersections: {graphData.intersections.join(", ")}</div>
        <div>
          Roads:{" "}
          {graphData.roads
            .map((r) => `${r.from}-${r.to}(${r.weight})`)
            .join(", ")}
        </div>
      </div>

      <button onClick={runGraphAlgorithms}>Run Graph Algorithms</button>

      {results.signalColors && (
        <div className="graph-results">
          <div className="signal-optimization">
            <div className="road-map">
              <h5>Road Network Map</h5>
              <pre
                style={{
                  fontFamily: "monospace",
                  fontSize: "14px",
                  lineHeight: "1.2",
                }}
              >
                {`    A - - -5- - - B - - -3- - - C
    |           |           |
    8           10          7
    |           |           |
    C - - -7- - - D - - -4- - - E`}
              </pre>
            </div>
            <h5>Traffic Signal Optimization (Graph Coloring):</h5>
            {Object.entries(results.signalColors).map(([node, color]) => (
              <div
                key={node}
                className="graph-node"
                style={{
                  borderColor: color.toLowerCase(),
                  backgroundColor: `${color.toLowerCase()}20`,
                }}
              >
                {node}: {color}
              </div>
            ))}
          </div>

          <div className="route-recommendation">
            <h5>Shortest Path (A to E):</h5>
            <div className="route-path">
              Path: {results.shortestPath.path.join(" → ")}
            </div>
            <div>Distance: {results.shortestPath.distance} units</div>
          </div>

          <div className="road-network">
            <h5>Optimal Road Network (MST):</h5>
            <div>Original roads: {results.totalRoads}</div>
            <div>MST roads: {results.mstRoads}</div>
            <div>
              MST: {results.mst.map((r) => `${r.from}-${r.to}`).join(", ")}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphTheory;
