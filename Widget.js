import React from "react";
import { BarChart, Bar, XAxis, YAxis } from "recharts";

const data = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 50 },
  { name: "Mar", value: 80 }
];

const Widget = ({ type }) => {
  if (type === "chart") {
    return (
      <div style={{ background: "#fff", padding: "10px" }}>
        <h4>Chart</h4>
        <BarChart width={250} height={150} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </div>
    );
  }

  if (type === "table") {
    return (
      <div style={{ background: "#fff", padding: "10px" }}>
        <h4>Table</h4>
        <table>
          <tbody>
            <tr><td>Order</td><td>1001</td></tr>
            <tr><td>Status</td><td>Delivered</td></tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (type === "kpi") {
    return (
      <div style={{ background: "#fff", padding: "10px" }}>
        <h4>KPI</h4>
        <h2>₹25,000</h2>
      </div>
    );
  }

  return null;
};

export default Widget;