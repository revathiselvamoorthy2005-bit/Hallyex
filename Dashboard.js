import React, { useState } from "react";
import GridLayout from "react-grid-layout";
import Widget from "./Widget";
import ConfigPanel from "./ConfigPanel";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
<div style={{ padding: "10px" }}></div>

const Dashboard = () => {
  const [layout, setLayout] = useState([]);
  const [widgets, setWidgets] = useState([]);
  const [showConfig, setShowConfig] = useState(false);

  const addWidget = (type) => {
    const id = Date.now().toString();

    setLayout([
      ...layout,
      { i: id, x: 0, y: Infinity, w: 4, h: 3 }
    ]);

    setWidgets([...widgets, { id, type }]);
  };

  return (
    <div>
      <button onClick={() => setShowConfig(!showConfig)}>
        Configure Dashboard
      </button>

      {showConfig && <ConfigPanel addWidget={addWidget} />}

      <GridLayout
        className="layout"
        layout={layout}
        cols={12}
        rowHeight={100}
        width={1200}
        onLayoutChange={(newLayout) => setLayout(newLayout)}
      >
        {widgets.map((w) => (
          <div key={w.id}>
            <Widget type={w.type} />
          </div>
        ))}
      </GridLayout>
    </div>
  );
};

export default Dashboard;