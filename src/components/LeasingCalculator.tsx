"use client";
import React, { useState } from "react";

export default function LeasingCalculator() {
  const [price, setPrice] = useState(100000);
  const [initial, setInitial] = useState(10);
  const [period, setPeriod] = useState(36);
  const [rate, setRate] = useState(7);

  const initialAmount = (price * initial) / 100;
  const financed = price - initialAmount;
  const monthlyRate =
    financed *
    ((rate / 100 / 12) * Math.pow(1 + rate / 100 / 12, period)) /
    (Math.pow(1 + rate / 100 / 12, period) - 1);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label className="flex flex-col">
          Cena naczepy (PLN)
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="border p-2 rounded"
          />
        </label>
        <label className="flex flex-col">
          Wpłata własna (%)
          <input
            type="number"
            value={initial}
            onChange={(e) => setInitial(Number(e.target.value))}
            className="border p-2 rounded"
          />
        </label>
        <label className="flex flex-col">
          Okres leasingu (miesiące)
          <input
            type="number"
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            className="border p-2 rounded"
          />
        </label>
        <label className="flex flex-col">
          Oprocentowanie (%)
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="border p-2 rounded"
          />
        </label>
      </div>

      <div className="bg-gray-100 p-4 rounded text-lg">
        <p>
          💰 Wpłata własna:{" "}
          <strong>
            {initialAmount.toLocaleString("pl-PL", {
              style: "currency",
              currency: "PLN",
            })}
          </strong>
        </p>
        <p>
          🚛 Finansowana kwota:{" "}
          <strong>
            {financed.toLocaleString("pl-PL", {
              style: "currency",
              currency: "PLN",
            })}
          </strong>
        </p>
        <p>
          📆 Miesięczna rata:{" "}
          <strong className="text-green-600">
            {monthlyRate.toLocaleString("pl-PL", {
              style: "currency",
              currency: "PLN",
            })}
          </strong>
        </p>
      </div>
    </div>
  );
}
