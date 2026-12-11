import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../utils/httperror";

export function auth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.slice(7) || "";
  try {
    res.locals.user = jwt.verify(token, process.env.JWT_SECRET!);
    next();
  } catch {
    throw new HttpError(401, "Please log in");
  }
}

export function librarianOnly(req: Request, res: Response, next: NextFunction) {
  if (res.locals.user?.role !== "LIBRARIAN") {
    throw new HttpError(403, "Not allowed");
  }
  next();
}
