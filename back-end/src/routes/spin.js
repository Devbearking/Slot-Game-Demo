import express from "express";
import { handleSpin } from "../controllers/spinController.js";

const router = express.Router();

router.get("/", handleSpin);

export default router;
