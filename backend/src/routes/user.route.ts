import { Router, type Response } from 'express'
import bcrypt from 'bcryptjs'
import prisma from '../utils/prisma.js'
import { generateToken } from '../utils/token.js'
import { middleware } from '../middleware/index.js'
import type { RequestWithUser } from '../types/index.js'
const userRoutes: Router = Router()

userRoutes.post("/register", async (req, res) => {
    try {
        const body = req.body
        const user = await prisma.user.create({
            data: {
                email: body.email,
                name: body.name,
                password: await bcrypt.hash(body.password, 10)
            }
        })
        const token = generateToken(user.id)
        res.status(201).json({ message: "User created successfully", user, token })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

userRoutes.get("/profile", middleware, async(req: RequestWithUser, res: Response)=> {
    try {
        const userId = req.userId
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        })
        res.status(200).json({user: user})
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

userRoutes.get("/check", middleware, async(req: RequestWithUser, res: Response)=> {
    try{
        const user = await prisma.user.findUnique({
            where: {
                id: req.userId
            }
        })
        res.status(200).json({message: "User Athenticated", user})
    }catch(error: any){
        res.status(500).json({ message: error.message || "Something went wrong" })
    }
})

userRoutes.post("/login", async (req, res) => {
    try {
        const body = req.body
        const user = await prisma.user.findUnique({
            where: {
                email: body.email
            }
        })

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        const isPasswordValid = await bcrypt.compare(body.password, user.password)
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid Credentials" })
        }
        const token = generateToken(user.id)
        res.status(200).json({
            message: "User logged in successfully",
            user,
            token
        })
    } catch (error: any) {
        res.status(500).json({ message: error.message || "Something went wrong" })
    }

})

export default userRoutes