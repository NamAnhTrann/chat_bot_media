import { Request, Response, NextFunction } from "express";
import { askLLM } from "../services/openAI";

export const conversation = async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: " Message is required",
      });
    }

    const reply = await askLLM(message);
    return res.json({
      success: true,
      reply: reply!.trim(),
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err });
  }
};
