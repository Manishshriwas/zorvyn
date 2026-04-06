import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch('/api/dashboard/summary')
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-200 p-4 rounded">
          Income: ₹{data.income || 0}
        </div>
        <div className="bg-red-200 p-4 rounded">
          Expense: ₹{data.expense || 0}
        </div>
      </div>
    </div>
  );
}
