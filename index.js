import express from "express";
import dotenv from "dotenv";
import accountsRoutes from "./src/routes/accounts.route.js";
import authRoutes from "./src/routes/auth.route.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";

const app = express();

// Middlewares
app.use(express.json())

app.get("/", (_req, res) => {
  res.send("<h1>Hola mundo</h1>");
});

app.use("/api/accounts", accountsRoutes)
// app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
  console.log(`Server iniciado! Ir a http://${HOST}:${PORT}/`);
});
