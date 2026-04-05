import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    message: "Basira AI Server is running royally!",
    timestamp: new Date().toISOString()
  });
});

export default app;
