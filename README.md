# Linux Auth Service

A Node.js REST API that provides user authentication and Linux system resource monitoring.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Secure HTTP-only authentication cookies
- Protected API endpoints
- Input validation using Zod
- Login rate limiting against brute-force attempts
- Security headers with Helmet
- Configurable CORS
- PostgreSQL database integration
- Linux CPU, memory, and disk monitoring
- Human-readable memory and disk metrics

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JSON Web Tokens (JWT)
- bcrypt
- Zod
- Helmet
- express-rate-limit

## Project Structure

```text
linux-auth-service/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── utils/
|   └── app.js
├── server.js
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Requirements

- Node.js
- npm
- PostgreSQL
- Linux environment for system monitoring

## Installation

Clone the repository:

```bash
git clone https://github.com/orbitux/linux-auth-service.git
cd linux-auth-service
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure your `.env` file with your database credentials and JWT secret.

## Database Setup

Create a PostgreSQL database named `linux_auth_service`.

Then execute the following SQL command:

```sql
CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| DB_HOST | PostgreSQL host |
| DB_PORT | PostgreSQL port |
| DB_NAME | Database name |
| DB_USER | Database username |
| DB_PASSWORD | Database password |
| JWT_SECRET | Secret used to sign JWTs |
| JWT_EXPIRES_IN | JWT expiration time |
| NODE_ENV | Application environment |

Generate a strong JWT secret:

```bash
openssl rand -hex 32
```

## Running the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server runs on port `4000` by default.

## API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/health` | Health check | No |
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Login | No |
| POST | `/api/auth/logout` | Logout | No |
| GET | `/api/auth/me` | Get authenticated user | Yes |
| GET | `/api/system/info` | Get Linux system information | Yes |

### Authentication

After successful login, the server sets an HTTP-only cookie containing the JWT.

Protected endpoints require this cookie.

## Security

- Passwords are hashed using bcrypt.
- JWTs are stored in HTTP-only cookies.
- Login attempts are rate-limited.
- Request bodies are validated using Zod.
- Helmet adds security-related HTTP headers.
- SQL queries use parameterized statements.
- System commands are executed using fixed arguments rather than user-controlled shell input.

## Notes

- The system monitoring endpoint is designed for Linux environments.
- The login rate limiter uses an in-memory store by default.
- Configure CORS and cookie settings appropriately before production deployment.
- Never commit your `.env` file or expose your JWT secret.

## License

No license has been specified yet.