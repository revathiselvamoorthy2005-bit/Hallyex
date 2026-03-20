import React, { useState } from "react";

function KPIWidgetForm() {
  const [form, setForm] = useState({
    title: "Untitled",
    width: 2,
    height: 2,
    metric: "",
    aggregation: "",
    format: "Number",
    precision: 0,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <h2>KPI Widget</h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
      />

      <p>Widget Type: KPI</p>

      <textarea name="description" onChange={handleChange} />

      <h3>Widget Size</h3>

      <input
        type="number"
        name="width"
        min="1"
        value={form.width}
        onChange={handleChange}
      />

      <input
        type="number"
        name="height"
        min="1"
        value={form.height}
        onChange={handleChange}
      />

      <h3>Data Settings</h3>

      <select name="metric" onChange={handleChange}>
        <option>Customer ID</option>
        <option>Customer name</option>
        <option>Email id</option>
        <option>Address</option>
        <option>Order date</option>
        <option>Product</option>
        <option>Created by</option>
        <option>Status</option>
        <option>Total amount</option>
        <option>Unit price</option>
        <option>Quantity</option>
      </select>

      <select name="aggregation" onChange={handleChange}>
        <option>Sum</option>
        <option>Average</option>
        <option>Count</option>
      </select>

      <select name="format" onChange={handleChange}>
        <option>Number</option>
        <option>Currency</option>
      </select>

      <input
        type="number"
        name="precision"
        min="0"
        value={form.precision}
        onChange={handleChange}
      />
    </div>
  );
}

export default KPIWidgetForm;