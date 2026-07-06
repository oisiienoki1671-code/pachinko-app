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
  const [editingId, setEditingId] = useState<number | null>(null);

  // ----------------------------
  // 読み込み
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

  if (editingId !== null) {
    const updated = history.map((item) =>
      item.id === editingId
        ? {
            ...item,
            date,
            hall,
            machine,
            investment: Number(investment || 0),
            payout: Number(payout || 0),
            profit:
              Number(payout || 0) - Number(investment || 0),
          }
        : item
    );

    setHistory(updated);
    localStorage.setItem(
      "pachinko-history",
      JSON.stringify(updated)
    );

    setEditingId(null);
  } else {
    const newRecord: PachinkoRecord = {
      id: Date.now(),
      date,
      hall,
      machine,
      investment: Number(investment || 0),
      payout: Number(payout || 0),
      profit:
        Number(payout || 0) - Number(investment || 0),
    };

    const updated = [newRecord, ...history];

    setHistory(updated);
    localStorage.setItem(
      "pachinko-history",
      JSON.stringify(updated)
    );
  }

  setDate("");
  setHall("");
  setMachine("");
  setInvestment("");
  setPayout("");
};


  // ----------------------------
  // 削除処理
  // ----------------------------
  const handleDelete = (id: number) => {
    const updated = history.filter((item) => item.id !== id);

    setHistory(updated);
    localStorage.setItem("pachinko-history", JSON.stringify(updated));
  };

  const handleEdit = (item: PachinkoRecord) => {
  setEditingId(item.id);

  setDate(item.date);
  setHall(item.hall);
  setMachine(item.machine);
  setInvestment(item.investment.toString());
  setPayout(item.payout.toString());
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

      <div className="font-bold mb-3">
        今回の収支：{profit.toLocaleString()}円
      </div>

      <button
  onClick={handleSave}
  className="bg-blue-600 text-white w-full p-2 rounded mb-4"
>
  {editingId !== null ? "更新" : "保存"}
</button>

      <div className="font-bold mb-4">
        合計収支：{totalProfit.toLocaleString()}円
      </div>

      <div className="space-y-3">
        {history.length === 0 ? (
          <div className="text-gray-500 text-center">
            まだ履歴がありません
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="border rounded p-3 shadow"
            >
              <div className="text-sm text-gray-500">
                {item.date}
              </div>

              <div className="font-semibold">
                {item.hall} / {item.machine}
              </div>

              <div>
                投資：{item.investment.toLocaleString()}円
              </div>

              <div>
                回収：{item.payout.toLocaleString()}円
              </div>

              <div
                className={
                  item.profit >= 0
                    ? "text-green-600 font-bold"
                    : "text-red-600 font-bold"
                }
              >
                収支：{item.profit.toLocaleString()}円
              </div>

               <div className="mt-2 flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  編集
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  削除
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}