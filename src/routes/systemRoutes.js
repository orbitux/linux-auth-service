import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import { getSystemInfoController } from '../controllers/systemController.js'
const router = express.Router()

router.get('/info', authMiddleware, getSystemInfoController)

export default router