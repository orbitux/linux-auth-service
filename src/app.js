import express from 'express'
import cookieParser from 'cookie-parser'
import healthRoutes from './routes/healthRoutes.js'
import systemRoutes from './routes/systemRoutes.js'
import loggerMiddleware from './middleware/loggerMiddleware.js'
import authRoutes from './routes/authRoutes.js'
import helmet from 'helmet'
import cors from 'cors'
const app = express()
app.use(helmet())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(loggerMiddleware)
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "Linux Auth Service is running!"
    })
})

app.use('/api', healthRoutes)
app.use('/system', systemRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/system', systemRoutes)
export default app