import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  return (
    <div className="min-h-screen bg-[#1E1E2F] flex justify-center items-center p-4">
      <div className="w-full max-w-3xl bg-[#2A2A40] p-6 rounded-2xl shadow-lg ">

        <h1 className="text-3xl text-white font-bold text-center mb-6">
          💰Expense Tracker
        </h1>

        <ExpenseForm />
        <ExpenseList />

      </div>
    </div>
  );
}

export default App;