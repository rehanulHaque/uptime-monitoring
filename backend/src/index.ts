import "dotenv/config"
import express from "express"
import cors from 'cors'

import UserRoute from './routes/user.route.js'
import WebsiteRoute from "./routes/website.route.js"
import "./queue/startup.js"
import "./queue/cleanup.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
}))

app.use(express.json())

app.use("/api/user", UserRoute)
app.use("/api/website", WebsiteRoute)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})