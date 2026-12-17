import express from 'express'
import healthRoutes from './routes/healthRoutes.js'
import systemRoutes from './routes/systemRoutes.js'
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "Linux Auth Service is running!"
    })
})

app.use('/api', healthRoutes)
app.use('/system', systemRoutes)
export default app