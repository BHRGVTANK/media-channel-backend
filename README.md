
# Node.js Express Backend API

This project is a backend-only Node.js/Express REST API, designed for user authentication, profile management, file uploads, and channel/subscription features. It uses MongoDB as the database and supports JWT-based authentication.

## Project Structure

- `server/` — Backend source code
	 - `src/` — Main source code
		  - `app.ts` — Express app setup
		  - `index.ts` — Entry point, DB connection
		  - `routes/` — API route definitions
		  - `controllers/` — Business logic for users, channels, etc.
		  - `models/` — Mongoose models
		  - `middlewares/` — Express middlewares (auth, multer, etc.)
		  - `utils/` — Utility functions and classes
		  - `public/` — Static files (e.g., uploaded avatars)
	 - `.env.sample` — Example environment variables
	 - `package.json` — Project dependencies and scripts
	 - `tsconfig.json` — TypeScript configuration

## Features

- User registration and login (JWT authentication)
- Password change and profile update
- Avatar and cover image upload (Cloudinary)
- Channel profile with subscription stats
- Secure API routes with middleware

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- MongoDB database

### Setup

1. Clone the repository and navigate to the project folder:
	```bash
	git clone <your-repo-url>
	cd back-pro/server
	```
2. Install dependencies:
	```bash
	npm install
	```
3. Copy `.env.sample` to `.env` and fill in your environment variables:
	```bash
	cp .env.sample .env
	# Edit .env with your credentials
	```
4. Start the development server:
	```bash
	npm run dev
	```

## API Endpoints

- `POST   /api/v1/users/register` — Register a new user (with avatar/cover upload)
- `POST   /api/v1/users/login` — Login and receive tokens
- `POST   /api/v1/users/logout` — Logout (requires JWT)
- `POST   /api/v1/users/refresh-token` — Refresh access token
- `POST   /api/v1/users/change-password` — Change password (requires JWT)
- `GET    /api/v1/users/current-user` — Get current user info (requires JWT)
- `PATCH  /api/v1/users/update-account` — Update user details (requires JWT)
- `PATCH  /api/v1/users/avatar` — Update avatar (requires JWT)
- `PATCH  /api/v1/users/cover-image` — Update cover image (requires JWT)
- `GET    /api/v1/users/c/:username` — Get channel profile (requires JWT)

## Environment Variables
See `.env.sample` in the `server/` folder for all required variables:
- MongoDB URI
- JWT secrets and expiry
- Cloudinary credentials
- CORS origin

## License
MIT
