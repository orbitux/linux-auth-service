import { z } from 'zod'

export const registerSchema = z.object({
    username: z.string().trim().min(3, 'Username must be at least 3 characters')
        .max(50, 'Username must not exceed 50 characters'),
    email: z.string().trim().email('invalid email address').max(250, 'Email must not exceed 250 characters')
        .toLowerCase(),
    password: z.string().min(8, 'Password must be at least 8 characters')
        .refine(password => Buffer.byteLength(password, 'utf-8') <= 72, 'Password must not exceed 72 bytes')
})

export const loginSchema = z.object({
    email: z.string().trim().email('Invalid email address').max(250, 'Email must not exceed 250 characters')
        .toLowerCase()
    ,
    password: z.string().min(1, 'password is required').refine(password => Buffer.byteLength(password, 'utf-8') <= 72,
    "invalid credentials"
)
})