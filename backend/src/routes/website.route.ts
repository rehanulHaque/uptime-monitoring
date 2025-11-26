import { Router, type Response } from 'express'
import { middleware } from '../middleware/index.js'
import type { RequestWithUser } from '../types/index.js'
import prisma from '../utils/prisma.js'
import { queue } from '../queue/index.js'

const websiteRoutes: Router = Router()

websiteRoutes.post("/", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const userId = req.userId
        const body = req.body
        const website = await prisma.website.create({
            data: {
                url: body.url,
                userId: userId,
                name: body.name
            }
        })
        await queue.add("url-ready", {
            url: body.url,
            name: body.name,
            userId,
            websiteId: website.id
        })
        res.status(201).json({ message: "Website created successfully", website })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

websiteRoutes.get("/", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const userId = req.userId
        const websites = await prisma.website.findMany({
            where: {
                userId
            }
        })
        const message = websites.length > 0 ? `${websites.length} websites found` : "No websites found"
        res.status(200).json({ message, websites })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

// GET SINGLE WEBSITE DETAILS
websiteRoutes.get("/:id", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const params = req.params
        const userId = req.userId
        const websites = await prisma.website.findFirst({
            where: {
                userId,
                id: params.id
            },
        })
        res.status(200).json({ message: "Websites fetched successfully", websites })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

// UPDATE SINGLE WEBSITE DETAILS
websiteRoutes.put("/:id", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const params = req.params
        const userId = req.userId
        const body = req.body
        const websites = await prisma.website.update({
            where: {
                userId,
                id: params.id
            },
            data: {
                name: body.name,
                url: body.url
            }
        })
        res.status(200).json({ message: "Websites updated successfully", websites })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

// DELETE ONE WEBSITE
websiteRoutes.delete("/:id", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const params = req.params
        const userId = req.userId

        await prisma.website.delete({
            where: {
                userId,
                id: params.id
            }
        })
        res.status(200).json({ message: "Websites deleted successfully" })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})
websiteRoutes.get("/status/:id", middleware, async (req: RequestWithUser, res: Response) => {
    try {
        const params = req.params
        const userId = req.userId
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" })
        }
        const status = await prisma.statusLog.findMany({
            where: {
                websiteId: params.id,
            }
        })
        const currentStatus = status[status.length - 1].status
        const statusLength = status.length
        const averageResponseTime = (status.reduce((acc: any, curr: any) => acc + curr.responseTime, 0) / statusLength).toFixed(3)
        const websites = {
            averageResponseTime,
            currentStatus,
            details: status
        }
        res.status(200).json({ message: "Websites status successfully", websites })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

websiteRoutes.get("/alerts", middleware, async(req: RequestWithUser, res: Response) => {
    try {
        const userId = req.userId
        const alerts = await prisma.alert.findMany({
            where: {
                userId
            }
        })
        const message = alerts.length > 0 ? `${alerts.length} alerts found` : "No alerts found"
        res.status(200).json({ message, alerts })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

export default websiteRoutes