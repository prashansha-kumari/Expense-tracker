const express = require("express");
const cors = require("cors");

const app = express();

// ✅ IMPORTANT
app.use(cors());
app.use(express.json());

const expenseRoutes = require("./routes/expenseRoutes");

app.use("/api/expenses", expenseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});