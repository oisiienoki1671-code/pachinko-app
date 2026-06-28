"use client";

import { useEffect, useState } from "react";

type PachinkoRecord = {
  id: number;
  date: string;
  hall: string;
  machine: string;
  investment: number;
  payout: number;
  profit: number;
};

export default function Home() {
  const [date, setDate] = useState("");
  const [hall, setHall] = useState("");
  const [machine, setMachine] = useState("");
  const [investment, setInvestment] = useState("");
  const [payout, setPayout] = useState("");

  const [history, setHistory] = useState<PachinkoRecord[]>([]);

  // ----------------------------
  // 読み込み（安全版）
  // ----------------------------
  useEffect(() => {
    const saved = localStorage.getItem("pachinko-history");
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setHistory(parsed);
      } else {
        setHistory([]);
      }
    } catch {
      setHistory([]);
    }
  }, []);

  // ----------------------------
  // 収支計算
  // ----------------------------
  const profit = Number(payout || 0) - Number(investment || 0);

  // ----------------------------
  // 保存処理
  // ----------------------------
  const handleSave = () => {
    if (!date || !machine) return;

    const newRecord: PachinkoRecord = {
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

    // フォームリセット
    setDate("");
    setHall("");
    setMachine("");
    setInvestment("");
    setPayout("");
  };

  // ----------------------------
  // 合計収支
  // ----------------------------
  const totalProfit = history.reduce((sum, item) => sum + item.profit, 0);

  return (
    <main className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">
        🎰 パチンコ・スロット収支
      </h1>

      {/* 入力フォーム */}
      <input
        className="border p-2 w-full mb-2"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="ホール"
        value={hall}
        onChange={(e) => setHall(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="機種"
        value={machine}
        onChange={(e) => setMachine(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        type="number"
        placeholder="投資"
        value={investment}
        onChange={(e) => setInvestment(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3"
        type="number"
        placeholder="回収"
        value={payout}
        onChange={(e) => setPayout(e.target.value)}
      />

      {/* その場収支 */}
      <div className="font-bold mb-3">
        収支：{profit.toLocaleString()}円
      </div>

      {/* 保存ボタン */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white w-full p-2 rounded mb-4"
      >
        保存
      </button>

      {/* 合計 */}
      <div className="font-bold mb-4">
        合計収支：{totalProfit.toLocaleString()}円
      </div>

      {/* 履歴 */}
      <div className="space-y-2">
        {history.map((item) => (
          <div key={item.id} className="border p-2 rounded">
            <div className="text-sm text-gray-600">{item.date}</div>
            <div>{item.hall} / {item.machine}</div>
            <div
              className={
                item.profit >= 0 ? "text-green-600" : "text-red-600"
              }
            >
              {item.profit.toLocaleString()}円
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}