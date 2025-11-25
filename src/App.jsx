import React, { useState, useEffect } from "react";

const MST_VISUALIZATION = () => {
  const [viewMode, setViewMode] = useState("comparison");
  const [showLabels, setShowLabels] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  // Generate 50 houses + 1 gateway in a realistic layout
  const generateNodes = () => {
    const nodes = [];
    // Gateway at center-bottom
    nodes.push({ id: 0, x: 400, y: 450, type: "gateway", label: "Gateway" });

    // Cluster 1 - Top left area (10 houses)
    const cluster1 = [
      { x: 60, y: 50 },
      { x: 130, y: 40 },
      { x: 100, y: 100 },
      { x: 170, y: 85 },
      { x: 50, y: 140 },
      { x: 120, y: 165 },
      { x: 190, y: 145 },
      { x: 80, y: 200 },
      { x: 150, y: 210 },
      { x: 210, y: 190 },
    ];

    // Cluster 2 - Top center (10 houses)
    const cluster2 = [
      { x: 280, y: 45 },
      { x: 350, y: 50 },
      { x: 420, y: 40 },
      { x: 310, y: 110 },
      { x: 380, y: 100 },
      { x: 450, y: 95 },
      { x: 320, y: 165 },
      { x: 390, y: 155 },
      { x: 460, y: 150 },
      { x: 340, y: 210 },
    ];

    // Cluster 3 - Top right area (10 houses)
    const cluster3 = [
      { x: 540, y: 50 },
      { x: 610, y: 45 },
      { x: 680, y: 55 },
      { x: 560, y: 115 },
      { x: 630, y: 110 },
      { x: 700, y: 100 },
      { x: 580, y: 170 },
      { x: 650, y: 165 },
      { x: 720, y: 155 },
      { x: 600, y: 220 },
    ];

    // Cluster 4 - Middle left (5 houses)
    const cluster4 = [
      { x: 70, y: 260 },
      { x: 140, y: 250 },
      { x: 90, y: 310 },
      { x: 160, y: 300 },
      { x: 120, y: 360 },
    ];

    // Cluster 5 - Middle center (5 houses)
    const cluster5 = [
      { x: 330, y: 260 },
      { x: 400, y: 255 },
      { x: 470, y: 260 },
      { x: 365, y: 315 },
      { x: 435, y: 310 },
    ];

    // Cluster 6 - Middle right (5 houses)
    const cluster6 = [
      { x: 590, y: 265 },
      { x: 660, y: 255 },
      { x: 610, y: 320 },
      { x: 680, y: 310 },
      { x: 640, y: 370 },
    ];

    // Cluster 7 - Bottom left (5 houses)
    const cluster7 = [
      { x: 80, y: 390 },
      { x: 150, y: 380 },
      { x: 110, y: 440 },
      { x: 180, y: 430 },
      { x: 50, y: 460 },
    ];

    const allClusters = [
      ...cluster1,
      ...cluster2,
      ...cluster3,
      ...cluster4,
      ...cluster5,
      ...cluster6,
      ...cluster7,
    ];
    allClusters.forEach((pos, i) => {
      nodes.push({
        id: i + 1,
        x: pos.x,
        y: pos.y,
        type: "house",
        label: `R${i + 1}`,
      });
    });

    return nodes;
  };

  const nodes = generateNodes();

  // Calculate distance between two nodes
  const distance = (n1, n2) => {
    return Math.sqrt(Math.pow(n1.x - n2.x, 2) + Math.pow(n1.y - n2.y, 2));
  };

  // Prim's Algorithm implementation
  const primMST = () => {
    const n = nodes.length;
    const visited = new Set([0]);
    const edges = [];

    while (visited.size < n) {
      let minEdge = null;
      let minDist = Infinity;

      for (let v of visited) {
        for (let u = 0; u < n; u++) {
          if (!visited.has(u)) {
            const d = distance(nodes[v], nodes[u]);
            if (d < minDist) {
              minDist = d;
              minEdge = { from: v, to: u, weight: d };
            }
          }
        }
      }

      if (minEdge) {
        edges.push(minEdge);
        visited.add(minEdge.to);
      }
    }

    return edges;
  };

  // Conventional method - sequential connection with some randomness
  const conventionalMethod = () => {
    const edges = [];
    // Simulate sequential connection in a suboptimal order (visiting all 50 houses)
    const order = [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      20,
      19,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      41,
      42,
      43,
      44,
      45,
      40,
      39,
      38,
      37,
      36,
      31,
      32,
      33,
      34,
      35,
      46,
      47,
      48,
      49,
      50,
    ];

    for (let i = 0; i < order.length - 1; i++) {
      edges.push({
        from: order[i],
        to: order[i + 1],
        weight: distance(nodes[order[i]], nodes[order[i + 1]]),
      });
    }

    return edges;
  };

  const mstEdges = primMST();
  const convEdges = conventionalMethod();

  const totalMST = mstEdges.reduce((sum, e) => sum + e.weight, 0);
  const totalConv = convEdges.reduce((sum, e) => sum + e.weight, 0);
  const savings = (((totalConv - totalMST) / totalConv) * 100).toFixed(1);
  const costPerMeter = 150000;
  const mstCost = ((totalMST * costPerMeter) / 1000000).toFixed(1);
  const convCost = ((totalConv * costPerMeter) / 1000000).toFixed(1);
  const savingsCost = (
    ((totalConv - totalMST) * costPerMeter) /
    1000000
  ).toFixed(1);

  // Animation for Prim's algorithm
  useEffect(() => {
    if (animating && animationStep < mstEdges.length) {
      const timer = setTimeout(() => {
        setAnimationStep((prev) => prev + 1);
      }, 500);
      return () => clearTimeout(timer);
    } else if (animationStep >= mstEdges.length) {
      setAnimating(false);
    }
  }, [animating, animationStep, mstEdges.length]);

  const startAnimation = () => {
    setAnimationStep(0);
    setAnimating(true);
    setViewMode("mst");
  };

  const renderEdge = (
    edge,
    index,
    color,
    strokeWidth = 2,
    animated = false
  ) => {
    const n1 = nodes[edge.from];
    const n2 = nodes[edge.to];
    return (
      <line
        key={`edge-${index}`}
        x1={n1.x}
        y1={n1.y}
        x2={n2.x}
        y2={n2.y}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={animated ? 0.9 : 0.7}
        className={animated ? "animate-pulse" : ""}
      />
    );
  };

  const renderNode = (node) => {
    const isGateway = node.type === "gateway";
    return (
      <g key={`node-${node.id}`}>
        {isGateway ? (
          <>
            <rect
              x={node.x - 15}
              y={node.y - 15}
              width={30}
              height={30}
              fill="#ef4444"
              stroke="#991b1b"
              strokeWidth={2}
              rx={4}
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="white"
              fontSize="10"
              fontWeight="bold"
            >
              GW
            </text>
          </>
        ) : (
          <>
            <circle
              cx={node.x}
              cy={node.y}
              r={8}
              fill="#3b82f6"
              stroke="#1d4ed8"
              strokeWidth={2}
            />
            {showLabels && (
              <text
                x={node.x}
                y={node.y - 12}
                textAnchor="middle"
                fill="#374151"
                fontSize="9"
              >
                {node.label}
              </text>
            )}
          </>
        )}
      </g>
    );
  };

  return (
    <div className="bg-gray-50 p-4 min-h-screen">
      <h1 className="text-xl font-bold text-center text-gray-800 mb-2">
        Visualisasi Minimum Spanning Tree
      </h1>
      <p className="text-center text-gray-600 text-sm mb-4">
        Optimasi Jaringan Kabel Internet Kompleks Perumahan (50 Rumah + 1
        Gateway)
      </p>

      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        <button
          onClick={() => {
            setViewMode("comparison");
            setAnimating(false);
          }}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            viewMode === "comparison"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          Perbandingan
        </button>
        <button
          onClick={() => {
            setViewMode("conventional");
            setAnimating(false);
          }}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            viewMode === "conventional"
              ? "bg-orange-500 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          Konvensional
        </button>
        <button
          onClick={() => {
            setViewMode("mst");
            setAnimating(false);
            setAnimationStep(mstEdges.length);
          }}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            viewMode === "mst"
              ? "bg-green-600 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          MST (Prim)
        </button>
        <button
          onClick={startAnimation}
          className="px-3 py-1.5 rounded text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition"
        >
          ▶ Animasi Prim
        </button>
        <button
          onClick={() => setShowLabels(!showLabels)}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            showLabels
              ? "bg-gray-600 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          {showLabels ? "Sembunyikan Label" : "Tampilkan Label"}
        </button>
      </div>

      {/* Graph Visualization */}
      <div className="flex justify-center gap-4 flex-wrap">
        {(viewMode === "comparison" || viewMode === "conventional") && (
          <div className="bg-white rounded-lg shadow-lg p-3">
            <h3 className="text-center font-semibold text-orange-600 mb-2">
              Metode Konvensional
            </h3>
            <svg
              width="380"
              height="250"
              viewBox="0 0 800 500"
              className="border rounded"
            >
              <rect width="800" height="500" fill="#f8fafc" />
              {/* Grid */}
              {[...Array(8)].map((_, i) => (
                <line
                  key={`vg-${i}`}
                  x1={i * 100}
                  y1={0}
                  x2={i * 100}
                  y2={500}
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />
              ))}
              {[...Array(5)].map((_, i) => (
                <line
                  key={`hg-${i}`}
                  x1={0}
                  y1={i * 100}
                  x2={800}
                  y2={i * 100}
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />
              ))}
              {convEdges.map((e, i) => renderEdge(e, i, "#f97316", 2.5))}
              {nodes.map(renderNode)}
            </svg>
            <div className="text-center mt-2 text-sm">
              <span className="text-gray-600">Total: </span>
              <span className="font-bold text-orange-600">
                {totalConv.toFixed(0)} m
              </span>
              <span className="text-gray-500 ml-2">≈ Rp {convCost} juta</span>
            </div>
          </div>
        )}

        {(viewMode === "comparison" || viewMode === "mst") && (
          <div className="bg-white rounded-lg shadow-lg p-3">
            <h3 className="text-center font-semibold text-green-600 mb-2">
              Algoritma Prim (MST){" "}
              {animating && `- Step ${animationStep}/${mstEdges.length}`}
            </h3>
            <svg
              width="380"
              height="250"
              viewBox="0 0 800 500"
              className="border rounded"
            >
              <rect width="800" height="500" fill="#f8fafc" />
              {/* Grid */}
              {[...Array(8)].map((_, i) => (
                <line
                  key={`vg2-${i}`}
                  x1={i * 100}
                  y1={0}
                  x2={i * 100}
                  y2={500}
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />
              ))}
              {[...Array(5)].map((_, i) => (
                <line
                  key={`hg2-${i}`}
                  x1={0}
                  y1={i * 100}
                  x2={800}
                  y2={i * 100}
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />
              ))}
              {(animating ? mstEdges.slice(0, animationStep) : mstEdges).map(
                (e, i) =>
                  renderEdge(
                    e,
                    i,
                    "#22c55e",
                    2.5,
                    animating && i === animationStep - 1
                  )
              )}
              {nodes.map(renderNode)}
            </svg>
            <div className="text-center mt-2 text-sm">
              <span className="text-gray-600">Total: </span>
              <span className="font-bold text-green-600">
                {totalMST.toFixed(0)} m
              </span>
              <span className="text-gray-500 ml-2">≈ Rp {mstCost} juta</span>
            </div>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="statis">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-3 text-center">
            📊 Hasil Perbandingan
          </h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-orange-50 rounded p-2">
              <div className="text-xs text-gray-500">Konvensional</div>
              <div className="font-bold text-orange-600">
                {totalConv.toFixed(0)} m
              </div>
              <div className="text-xs text-gray-500">Rp {convCost} juta</div>
            </div>
            <div className="bg-green-50 rounded p-2">
              <div className="text-xs text-gray-500">MST (Prim)</div>
              <div className="font-bold text-green-600">
                {totalMST.toFixed(0)} m
              </div>
              <div className="text-xs text-gray-500">Rp {mstCost} juta</div>
            </div>
            <div className="bg-blue-50 rounded p-2">
              <div className="text-xs text-gray-500">Penghematan</div>
              <div className="font-bold text-blue-600">{savings}%</div>
              <div className="text-xs text-gray-500">Rp {savingsCost} juta</div>
            </div>
          </div>
          <div className="mt-3 text-xs text-gray-500 text-center">
            *Asumsi: 50 rumah + 1 gateway (51 simpul) | Biaya kabel: Rp
            150.000/meter
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
              GW
            </div>
            <span className="text-gray-600">Gateway</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">Rumah</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-1 bg-orange-500 rounded"></div>
            <span className="text-gray-600">Kabel Konvensional</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-1 bg-green-500 rounded"></div>
            <span className="text-gray-600">Kabel MST</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MST_VISUALIZATION;