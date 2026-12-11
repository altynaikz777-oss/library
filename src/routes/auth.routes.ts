import { Router } from "express";

const router = Router();

router.post("/register", (req, res) => res.json({ message: "register" }));
router.post("/login", (req, res) => res.json({ message: "login" }));
router.get("/me", (req, res) => res.json({ message: "me" }));

export default router;
