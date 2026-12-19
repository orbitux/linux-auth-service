import express from 'express'
import cookieParser from 'cookie-parser'
import healthRoutes from './routes/healthRoutes.js'
import systemRoutes from './routes/systemRoutes.js'
import loggerMiddleware from './middleware/loggerMiddleware.js'
import authRoutes from './routes/authRoutes.js'
import helmet from 'helmet'
const app = express()
app.use(helmet())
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
export default app