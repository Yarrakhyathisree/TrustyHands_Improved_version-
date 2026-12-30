import express from "express";
import { getServicesCatalog } from "../controllers/serviceController.js";

const router = express.Router();

router.get("/", getServicesCatalog);

export default router;
