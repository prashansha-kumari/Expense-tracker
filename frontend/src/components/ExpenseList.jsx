import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#4CAF50", "#FF9800", "#2196F3", "#E91E63"];

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const categoryData = Object.values(
    expenses.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += Number(curr.amount);
      return acc;
    }, {})
  );

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    fetchExpenses();
  };

  return (
    <div>
      <h2 className="text-green-400 mb-4">Total: ₹{total}</h2>

      {categoryData.length > 0 && (
        <div className="flex justify-center mb-6">
          <PieChart width={300} height={300}>
            <Pie data={categoryData} dataKey="value" outerRadius={100}>
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      )}

      <div className="space-y-3">
        {expenses.map((e) => (
          <div key={e.id} className="flex justify-between bg-[#3A3A55] p-3 rounded">
            <div>
              <p className="text-white">{e.title}</p>
              <p className="text-gray-400 text-sm">{e.category}</p>
            </div>

            <div>
              <p className="text-green-400">₹{e.amount}</p>
              <button onClick={() => deleteExpense(e.id)} className="text-red-400 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;