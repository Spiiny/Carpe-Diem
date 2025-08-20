import React, { useState } from "react";
import {
  CheckCircleIcon,
  XCircleIcon,
  BellAlertIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/solid";

export default function TaxAndReminder() {
  const [payments, setPayments] = useState([
    { category: "Utilities", name: "Electricity Bill", amount: 1200, date: "2025-08-10" },
    { category: "Utilities", name: "Water Bill", amount: 800, date: "2025-08-12" },
  ]);

  const [completed, setCompleted] = useState([]);
  const [formData, setFormData] = useState({
    category: "Utilities",
    name: "",
    amount: "",
    date: "",
    notes: "",
  });

  const toggleItem = (idx) => {
    setCompleted((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const progress = (completed.length / payments.length) * 100;

  const features = [
    {
      icon: <BellAlertIcon className="h-8 w-8 text-blue-500" />,
      title: "Smart Reminders",
      description: "Never miss a bill payment with AI-powered alerts.",
    },
    {
      icon: <CalendarDaysIcon className="h-8 w-8 text-green-500" />,
      title: "Auto Scheduling",
      description: "Set recurring reminders for monthly expenses.",
    },
    {
      icon: <CreditCardIcon className="h-8 w-8 text-purple-500" />,
      title: "Secure Payments",
      description: "Pay directly from the app with encryption.",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.amount) return;

    const newPayment = {
      category: formData.category,
      name: formData.name,
      amount: parseFloat(formData.amount),
      date: formData.date,
      notes: formData.notes,
    };

    setPayments((prev) => [...prev, newPayment]);
    setFormData({
      category: "Utilities",
      name: "",
      amount: "",
      date: "",
      notes: "",
    });
  };

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const taxAmount = totalAmount * 0.18; // Example 18% tax

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 py-8 bg-gray-50 min-h-screen">
      {/* Left Column */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Bill & Taxes</h2>

        {/* Progress */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-500 h-3 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {completed.length} of {payments.length} tasks completed
          </p>
        </div>

        {/* Payment List */}
          <ul className="space-y-3 mb-4">
            {payments.map((p, idx) => {
              const isDone = completed.includes(idx);
              return (
                <li
                  key={idx}
                  onClick={() => toggleItem(idx)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                    isDone
                      ? "bg-green-50 border-green-300"
                      : "bg-gray-50 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span
                        className={`font-medium text-gray-800 block ${
                          isDone ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {p.name} — ₹{p.amount.toFixed(2)}
                      </span>
                      <span className="text-xs text-gray-500">
                        {p.category} • {p.date || "No date"}
                      </span>
                    </div>
                    {isDone ? (
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                    ) : (
                      <XCircleIcon className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>


        {/* Totals */}
        <div className="p-4 bg-gray-100 rounded-lg">
          <div className="flex justify-between mb-1">
            <span className="font-semibold">Total Bill</span>
            <span>₹{totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Tax (18%)</span>
            <span>₹{taxAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div>
        {/* Add Payment Form */}
        <div className="bg-[#fdf6f0] rounded-2xl shadow p-6 mb-6 border border-amber-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Add New Payment
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-400 outline-none"
              >
                <option>Utilities</option>
                <option>Rent</option>
                <option>Insurance</option>
              </select>

              <input
                type="text"
                name="name"
                placeholder="e.g., Water Bill"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-400 outline-none"
              />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                name="amount"
                placeholder="₹50.00"
                value={formData.amount}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-400 outline-none"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-400 outline-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-amber-800 text-white rounded-lg shadow hover:bg-amber-900 transition"
              >
                Add Payment
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    category: "Utilities",
                    name: "",
                    amount: "",
                    date: "",
                    notes: "",
                  })
                }
                className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow p-5 relative overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              <div className="mb-3">{feature.icon}</div>
              <h3 className="font-semibold text-gray-800">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
