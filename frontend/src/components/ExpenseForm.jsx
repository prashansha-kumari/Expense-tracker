import { useState } from "react";
import axios from "axios";

const ExpenseForm = () => {
  const [data, setData] = useState({
    title: "",
    amount: "",
    category: "",
  });

  const handleChange = (e) => {
    // console.log(e);
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.title || !data.amount || !data.category) {
      alert("All fields required");
      return;
    }
    console.log("Sending:", data);

    try {
      await axios.post("http://localhost:5000/api/expenses/add", data);

      alert("Expense Added");

      setData({ title: "", amount: "", category: "" });

      window.location.reload(); // simple refresh
    } 
    catch (err) {
      console.error(err);
      alert("Error adding expense");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#3A3A55] p-5 rounded-xl mb-6">
      <h2 className="text-white mb-4">Add Expense</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          name="title"
          value={data.title}
          onChange={handleChange}
          placeholder="Title"
          className="p-2 rounded bg-[#2A2A40] text-white"
        />

        <input
          name="amount"
          value={data.amount}
          onChange={handleChange}
          type="number"
          placeholder="Amount"
          className="p-2 rounded bg-[#2A2A40] text-white"
        />

        <input
          name="category"
          value={data.category}
          onChange={handleChange}
          placeholder="Category"
          className="p-2 rounded bg-[#2A2A40] text-white"
        />
      </div>

      <button
        type="submit"
        className="mt-4 w-full bg-blue-500 text-white py-2 rounded"
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
