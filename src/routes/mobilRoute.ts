import { Router } from "express";
import { getAllMobil, createMobil } from "../controllers/mobilController.js";

const router = Router();

router.get("/", getAllMobil);
router.post("/", createMobil); // Atau router.post("/", createMobil);

export default router;