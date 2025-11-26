import type { NextFunction, RequestHandler, Response } from "express";
import { verifyToken } from "../utils/token.js";
import type { RequestWithUser } from "../types/index.js";

export const middleware: RequestHandler = (req: RequestWithUser, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" })
        }
        const userId = verifyToken(token) as {id: string}
        req.userId = userId.id
        next()
    } catch (error: any) {
        return res.status(401).json({ message: "Unauthorized" })
    }
}