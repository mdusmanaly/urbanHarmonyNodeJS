import express from "express";
import cors from "cors"; // Import the cors package
import userRouter from "./routes/userRouter.js";
import error from "./service/error.js";
import connectDB from "./db/connection.js";

const app = express();

// Configure CORS middleware
app.use(cors({
  origin: '*', // Allow all origins (for development)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Allowed methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allowed headers
  credentials: true // Allow credentials
}));

// Parse JSON bodies
app.use(express.json());

// Routes
app.use("/api", userRouter);

// Error handling middleware
app.use(error);

// Database connection and server start
connectDB.then((result) => {
  app.listen(3000, () => {
    console.log(`Server is running on port 3000`);
  });
}).catch((err) => {
  console.log(`${err} error in connecting to the database`);
});