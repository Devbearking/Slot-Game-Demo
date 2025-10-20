import express from "express";
import cors from "cors";
import spinRoutes from "./src/routes/spin.js";
import { ReelsConfig } from "./src/config/config.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/spin", spinRoutes);

app.get("/api/config", (req, res) => {
  res.json(ReelsConfig.ReelBuffers);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
