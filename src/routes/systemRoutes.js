import express from 'express'
const router = express.Router()

router.get('/info', (req, res) => {
    res.json({
        success: true,
        message: "system information endpoint"
    })
})

export default router