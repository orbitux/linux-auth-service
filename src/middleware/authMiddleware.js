import jwt from 'jsonwebtoken'
const authMiddleware = (req, res, next) => {
    const token = req.cookies?.accessToken
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = {
            id: decoded.userId
        }
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: "Token expired"
            })
        }
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        })
    }
}
export default authMiddleware