import { Router } from "express";

const router = Router();

router.post("/", (req, res) => res.json({ message: "reserve a book" }));

export default router;
