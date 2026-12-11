// src/routes/index.ts
import { Router } from "express";
import authRoutes from "./auth.routes";
import bookRoutes from "./book.routes";
import reserveRoutes from "./reserve.routes";

const router = Router();

router.use("/", authRoutes); // /api/register, /api/login, /api/me
router.use("/books", bookRoutes); // /api/books
router.use("/reserves", reserveRoutes); // /api/reserves

export default router;
