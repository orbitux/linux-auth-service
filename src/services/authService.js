import bcrypt from 'bcrypt'
import pool from '../config/db.js'
import generateToken from '../utils/generateToken.js'
export const registerUser = async (username, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 12)
    const result = await pool.query(`
            INSERT INTO users (username,email,password_hash)
            VALUES($1,$2,$3) RETURNING id,username,email,created_at
        `, [username, email, hashedPassword])
    return result.rows[0]
}

export const loginUser = async (email, password) => {
    const result = await pool.query(`
            SELECT id,username,email,password_hash
            FROM users
            WHERE email = $1
        `, [email])

    const user = await result.rows[0]

    if (!user) {
        throw new Error('INVALID_CREDENTIALS')
    }
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    )
    if (!isPasswordValid) {
        throw new Error('INVALID_CREDENTIALS')
    }
    const token = generateToken(user.id)
    const { password_hash, ...safeUser } = user
    return {
        user: safeUser,
        token
    }
}

export const getUserById = async (userId) => {
    const result = await pool.query(`
            SELECT id,username,email,created_at
            FROM users
            WHERE id = $1
        `, [userId])

    return result.rows[0]
}