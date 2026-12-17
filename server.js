import express from 'express'

//create express app
const app = express()

const PORT = 4000

// route
app.get('/', (req, res) => {
    // send a JSON message to client
    res.json({
        success: true,
        message: "Linux Auth Service is running!"
    })
})

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        service: "Linux Auth Service",
        status: "healthy"
    })
})

// running server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})