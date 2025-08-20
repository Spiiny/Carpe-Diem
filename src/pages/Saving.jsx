import React, { useState } from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const COLORS = ["#4B3F2F", "#F6C7B4", "#D1A46D", "#8E6E53", "#FFD700", "#B5651D"];

export default function Saving() {
  const [total, setTotal] = useState(10000);
  const [funds, setFunds] = useState({
    emergency: 900,
    vacation: 4200,
    car: 4900,
  });
  const [locked, setLocked] = useState({});
  const [newName, setNewName] = useState("");

  const percentage = (value) => {
    if (!total || isNaN(value) || value <= 0) return 0;
    return ((value / total) * 100).toFixed(0);
  };

  const toggleLock = (name) => {
    setLocked((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleChange = (name, value) => {
    value = Number(value);

    const lockedKeys = Object.keys(funds).filter((k) => locked[k]);
    const unlockedKeys = Object.keys(funds).filter(
      (k) => !locked[k] && k !== name
    );

    const lockedTotal = lockedKeys.reduce(
      (sum, k) => sum + (k === name ? 0 : funds[k]),
      0
    );

    value = Math.min(value, total - lockedTotal);

    let newFunds = { ...funds, [name]: value };

    const remainingTotal = total - lockedTotal - value;

    const unlockedSum = unlockedKeys.reduce((sum, k) => sum + funds[k], 0);
    unlockedKeys.forEach((key) => {
      newFunds[key] =
        unlockedSum > 0
          ? Math.round((funds[key] / unlockedSum) * remainingTotal)
          : 0;
    });

    setFunds(newFunds);
  };

  const handleTotalChange = (value) => {
    value = Number(value);
    setTotal(value);

    const currentTotal = Object.values(funds).reduce((a, b) => a + b, 0);
    const newFunds = {};
    Object.keys(funds).forEach((key) => {
      newFunds[key] = Math.round((funds[key] / currentTotal) * value);
    });
    setFunds(newFunds);
  };

  const handleAddSaving = () => {
    if (!newName.trim()) return;
    const newKey = newName.toLowerCase();
    if (funds[newKey]) return; // avoid duplicates

    const updatedFunds = { ...funds, [newKey]: 0 };
    setFunds(updatedFunds);
    setLocked((prev) => ({ ...prev, [newKey]: false }));
    setNewName("");
  };

  const data = Object.keys(funds).map((key, i) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value: funds[key],
    color: COLORS[i % COLORS.length],
  }));

  return (
    <div className="min-w-screen m-auto bg-[#fdf6f0]">
    <div className="p-6 max-w-5xl mx-auto min-h-screen bg-[#fdf6f0]">
      <div className="bg-gradient-to-r from-amber-100 to-yellow-50 p-4 rounded-lg shadow text-center mb-6">
        <h2 className="text-lg font-semibold text-gray-700">
          Monthly Savings Amount
        </h2>
        <input
          type="number"
          value={total}
          onChange={(e) => handleTotalChange(e.target.value)}
          className="text-3xl font-bold text-gray-900 border rounded-lg w-48 mx-auto py-1 mt-2 bg-white shadow-inner text-center"
        />
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-3 items-center">
        <input
          type="text"
          placeholder="Saving Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="border rounded-lg px-3 py-2 w-2/3"
        />
        <button
          onClick={handleAddSaving}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
        >
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {data.map((item) => (
            <div
              key={item.name}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between text-gray-700 font-medium items-center">
                <span>{item.name}</span>
                <div className="flex items-center gap-2">
                  <span>
                    ₹{(funds[item.name.toLowerCase()] || 0).toLocaleString()} (
                    {percentage(funds[item.name.toLowerCase()] || 0)}%)
                  </span>
                  <button
                    onClick={() => toggleLock(item.name.toLowerCase())}
                    className={`px-2 py-1 rounded text-sm ${
                      locked[item.name.toLowerCase()]
                        ? "bg-red-500 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    {locked[item.name.toLowerCase()] ? "Unlock" : "Lock"}
                  </button>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max={total}
                value={funds[item.name.toLowerCase()] || 0}
                onChange={(e) =>
                  handleChange(item.name.toLowerCase(), e.target.value)
                }
                disabled={locked[item.name.toLowerCase()]}
                className="w-full mt-3 accent-yellow-500 cursor-pointer"
              />
              <div
                className={`h-2 mt-2 rounded-full`}
                style={{ backgroundColor: item.color }}
              />
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Percentage Split
          </h3>
          <PieChart width={300} height={300}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
    </div>
  );
}
