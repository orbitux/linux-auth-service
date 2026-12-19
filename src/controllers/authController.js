import { getUserById, loginUser, registerUser } from "../services/authService.js"

export const registerController = async (req, res) => {
    try {
        const { username, email, password } = req.body
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            })
        }
        const user = await registerUser(username, email, password)
        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user
        })
    } catch (error) {
        console.error('Register error:', error)
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'username or email already exists'
            })
        }
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'email and password are required'
            })
        }
        const result = await loginUser(email, password)
        res.cookie('accessToken', result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/'
        })
        return res.status(200).json({
            success: true,
            message: 'login successful',
            user: result.user
        })
    } catch (error) {
        if (error.message === 'INVALID_CREDENTIALS') {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }
        console.error('Login error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

export const getMeController = async (req, res) => {
    try {
        const user = await getUserById(req.user.id)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }
        return res.status(200).json({
            success: true,
            user
        })
    } catch (error) {
        console.error('Get me error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

export const logoutController = async (req, res) => {
    res.clearCookie('accessToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    })

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    })
}