import { Router } from "express";
import { getRekomendasi } from "../controllers/rekomendasiController.js";

const router = Router();

// Membuat endpoint POST untuk meminta rekomendasi
router.post("/", getRekomendasi);

export default router;