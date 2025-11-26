import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

export const generateToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: "1d" })
}

export const verifyToken = (token: string) => {
    return jwt.verify(token, process.env.JWT_SECRET!)
}

export const comparePassword = async (password: string, hash: string) => {
    return await bcrypt.compare(password, hash)
}