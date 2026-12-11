import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/httperror";

export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: "Route not found" });
}

// 4 parameters: Express recognizes this as the error handler
export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof HttpError)
    return res.status(err.status).json({ message: err.message });
  if (err.code === "P2002")
    return res.status(409).json({ message: "Already exists" });
  if (err.code === "P2025")
    return res.status(404).json({ message: "Not found" });

  console.error(err); // the real error is only in the server log
  res.status(500).json({ message: "Server error" });
}
