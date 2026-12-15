# CareerConnect — Full-Stack Job Portal

CareerConnect is a full-stack job portal built as a portfolio project. It is designed to connect job seekers with recruiters through searchable job listings and a simple application workflow.

## Tech stack
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT and bcrypt

## Features in this starter
- Browse and search job listings
- Register and log in as a job seeker or recruiter
- Protected API routes using JSON Web Tokens
- Recruiters can create and view their own job posts
- Logged-in job seekers can apply for jobs
- REST API with basic validation and error handling

## Run locally
### 1. Requirements
Install Node.js (LTS) and MongoDB, or use a MongoDB Atlas connection string.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your MongoDB URI and JWT secret to backend/.env
npm run dev
```
The API runs at http://localhost:5000.

### 3. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in |
| GET | /api/jobs | List and search jobs |
| POST | /api/jobs | Create a job (recruiter) |
| POST | /api/jobs/:id/apply | Apply for a job (job seeker) |
| GET | /api/jobs/mine | View recruiter's jobs |

## Project structure
```
backend/
  config/       database connection
  middleware/   JWT authentication
  models/       User and Job schemas
  routes/       authentication and job APIs
frontend/
  src/          React application
```

## Next improvements
- Recruiter dashboard to review applicants
- Edit/delete job listings
- Job seeker profile and application history
- Pagination, tests, and deployment
- Add screenshots and a live demo link

## Author
Priyanka M C
