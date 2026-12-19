import express from 'express'
import { getMeController, loginController, logoutController, registerController } from '../controllers/authController.js'
import validateMiddleware from '../middleware/validateMiddleware.js'
import { loginSchema, registerSchema } from '../utils/validationSchemas.js'
import authMiddleware from '../middleware/authMiddleware.js'
const router = express.Router()

router.post('/register', validateMiddleware(registerSchema), registerController)
router.post('/login', validateMiddleware(loginSchema), loginController)
router.post('/logout', logoutController)
router.get('/me', authMiddleware, getMeController)
export default router