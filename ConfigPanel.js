import React from "react";
<div className="config-panel"></div>
const ConfigPanel = ({ addWidget }) => {
  return (
    <div style={{ margin: "20px" }}>
      <h3>Add Widgets</h3>

      <button onClick={() => addWidget("chart")}>Add Chart</button>
      <button onClick={() => addWidget("table")}>Add Table</button>
      <button onClick={() => addWidget("kpi")}>Add KPI</button>
    </div>
  );
};

export default ConfigPanel;