import { Request, Response, NextFunction } from "express";
import * as service from "../services/book.services";

export async function list(req: Request, res: Response) {
  res.json(await service.getAll());
}
