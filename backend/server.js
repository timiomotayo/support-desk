const path = require("path");
const express = require("express");
const dotenv = require("dotenv").config();
const PORT = process.env.PORT || 5000;
const { errorHandler } = require("./middleware/errorMiddleware");
const connectDB = require("./config/db");
const colors = require("colors");

const app = express();

// Connect to database
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// User router
const userRouter = require("./routes/userRoutes");
app.use("/api/users", userRouter);

// Ticket router
const ticketRouter = require("./routes/ticketRoutes");
app.use("/api/tickets", ticketRouter);

// Serve frontend
if (process.env.NODE_ENV === "production") {
  // Set build folder as static
  app.use(express.static(path.join(__dirname, "../frontend/build")));

  //if any endpoint not specified is hit, then it will render the index.html of the react build folder
  app.get("*", (req, res) =>
    res.sendFile(__dirname, "../", "frontend", "build", "index.html")
  );
} else {
  //else show the welcome page we created earlier
  app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to Support Desk API" });
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
