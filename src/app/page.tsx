"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [date, setDate] = useState("");
  const [hall, setHall] = useState("");
  const [machine, setMachine] = useState("");
  const [investment, setInvestment] = useState("");
  const [payout, setPayout] = useState("");
  const [history, setHistory] = useState([]);

  // 読み込み
  useEffect(() => {
  if (typeof window === "undefined") return;

  const saved = localStorage.getItem("pachinko-history");

  if (saved) {
    try {
      setHistory(JSON.parse(saved) || []);
    } catch {
      setHistory([]);
    }
  }
}, []);

  // 収支
  const profit = Number(payout || 0) - Number(investment || 0);

  // 保存
  const handleSave = () => {
  if (!date || !machine) return;

    const newRecord = {
      id: Date.now(),
      date,
      hall,
      machine,
      investment: Number(investment || 0),
      payout: Number(payout || 0),
      profit,
    };

    const updated = [newRecord, ...history];

    setHistory(updated);
    localStorage.setItem("pachinko-history", JSON.stringify(updated));

    setDate("");
    setHall("");
    setMachine("");
    setInvestment("");
    setPayout("");
  };

  // 月合計
  const monthTotal = history.reduce(
  (sum, item) => sum + (item.profit || 0),
  0
);

  return (
    <main className="p-6 max-w-md mx-auto">

      <h1 className="text-xl font-bold mb-4">
        🎰 パチンコ・スロット収支
      </h1>

      {/* 入力 */}
      <input className="border p-2 w-full mb-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input className="border p-2 w-full mb-2" placeholder="ホール" value={hall} onChange={(e) => setHall(e.target.value)} />
      <input className="border p-2 w-full mb-2" placeholder="機種" value={machine} onChange={(e) => setMachine(e.target.value)} />
      <input className="border p-2 w-full mb-2" type="number" placeholder="投資" value={investment} onChange={(e) => setInvestment(e.target.value)} />
      <input className="border p-2 w-full mb-3" type="number" placeholder="回収" value={payout} onChange={(e) => setPayout(e.target.value)} />

      {/* 収支表示 */}
      <div className="font-bold mb-3">
        収支：{profit.toLocaleString()}円
      </div>

      {/* 保存 */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white w-full p-2 rounded mb-4"
      >
        保存
      </button>

      {/* 月合計 */}
      <div className="font-bold mb-4">
        合計収支：{monthTotal.toLocaleString()}円
      </div>

      {/* 履歴 */}
      <div className="space-y-2">
        {history.map((item) => (
          <div key={item.id} className="border p-2 rounded">
            <div>{item.date}</div>
            <div>{item.machine}</div>
            <div className={item.profit >= 0 ? "text-green-600" : "text-red-600"}>
              {item.profit.toLocaleString()}円
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}