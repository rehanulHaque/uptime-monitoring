# ⏱️ UpTime Luffy - Website Monitoring Application

A modern, sleek, and responsive web application for monitoring website uptime, response times, and status history in real-time. Built with **React**, **Express**, **PostgreSQL**, and **Redis**.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Pages](#frontend-pages)
- [Database Schema](#database-schema)
- [Monitoring System](#monitoring-system)
- [Development](#development)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### User Management
- 🔐 User registration and login with JWT authentication
- 🛡️ Secure password hashing using bcryptjs
- 👤 User profile and authentication state management
- 🔑 Token-based authorization for protected routes

### Website Monitoring
- 📡 Add and manage multiple websites for monitoring
- 🕐 Real-time uptime and response time tracking
- 📊 Interactive charts showing response time history
- ✅ Status history with detailed logs
- 🔄 Manual refresh of website status
- ✏️ Edit website name and URL
- 🗑️ Delete monitored websites

### Status Tracking
- ⬆️ Real-time UP/DOWN status detection
- ⏱️ Response time measurement in milliseconds
- 📈 Historical status logs for analysis
- 📝 Timestamp tracking for all checks
- 🎯 Average response time calculation
- 📊 Uptime percentage statistics

### UI/UX
- 🎨 Modern, sleek design with Tailwind CSS
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth animations with Framer Motion
- 🌗 Clean light theme with gradient backgrounds
- 📋 Dynamic status cards and tables
- 🔍 Website search and filtering
- 🎯 Intuitive navigation with breadcrumbs

### Forms & Validation
- ✅ Form validation using Zod schemas
- 📝 React Hook Form integration
- 🎨 Custom form inputs with error messages
- 🔔 Toast notifications for user feedback

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js (TypeScript)
- **Framework:** Express.js 5.x
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Cache/Queue:** Redis (Valkey)
- **Task Queue:** BullMQ
- **Scheduling:** node-cron
- **Authentication:** JWT (jsonwebtoken)
- **Hashing:** bcryptjs
- **Email:** Nodemailer
- **API Client:** Axios

### Frontend
- **Framework:** React 19.x
- **Language:** TypeScript
- **Build Tool:** Vite
- **State Management:** Zustand
- **Routing:** React Router v7
- **Forms:** React Hook Form + Zod
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **Date Handling:** date-fns
- **Notifications:** React Hot Toast

### DevOps & Infrastructure
- **Containerization:** Docker Compose
- **Package Manager:** pnpm
- **Code Quality:** ESLint
- **Linting:** TypeScript ESLint

---

## 📁 Project Structure

```
website-monitoring/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express server setup
│   │   ├── prisma.config.ts      # Prisma client config
│   │   ├── middleware/
│   │   │   └── index.ts          # Auth middleware
│   │   ├── queue/
│   │   │   ├── index.ts          # BullMQ queue setup
│   │   │   ├── worker.ts         # Worker to process jobs
│   │   │   ├── startup.ts        # Startup jobs
│   │   │   └── cleanup.ts        # Cleanup jobs
│   │   ├── routes/
│   │   │   ├── user.route.ts     # User auth endpoints
│   │   │   └── website.route.ts  # Website CRUD & status endpoints
│   │   ├── types/
│   │   │   └── index.ts          # TypeScript types
│   │   └── utils/
│   │       ├── prisma.ts         # Prisma client singleton
│   │       ├── token.ts          # JWT utilities
│   │       ├── mail.ts           # Email sending
│   │       └── monitor.ts        # Website monitoring logic
│   ├── prisma/
│   │   ├── schema.prisma         # Database schema
│   │   └── migrations/           # DB migrations
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx               # Main app component
│   │   ├── main.tsx              # Entry point
│   │   ├── index.css             # Global styles
│   │   ├── components/
│   │   │   └── Navbar.tsx        # Navigation bar
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx   # Landing page
│   │   │   ├── LoginPage.tsx     # User login
│   │   │   ├── RegisterPage.tsx  # User registration
│   │   │   ├── HomePage.tsx      # Website list dashboard
│   │   │   ├── SitePage.tsx      # Detailed site view
│   │   │   └── AddWebsitePage.tsx# Add new website
│   │   ├── store/
│   │   │   ├── user.ts           # User auth store (Zustand)
│   │   │   └── website.ts        # Website store (Zustand)
│   │   ├── types/
│   │   │   ├── index.ts          # TypeScript types
│   │   │   └── schemas/
│   │   │       └── index.ts      # Zod schemas for validation
│   │   └── utils/
│   │       └── query.ts          # Query utilities
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml            # Docker services
├── README.md                      # This file
└── .env.example                   # Environment variables template
```

---

## 📦 Prerequisites

- **Node.js:** v18.x or higher
- **pnpm:** v10.x or higher (or npm/yarn)
- **Docker & Docker Compose:** For running PostgreSQL and Redis
- **Git:** For version control

---

## 🚀 Installation

### 1. Clone Repository
```bash
git clone <repository-url>
cd website-monitoring
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
pnpm install
```

**Frontend:**
```bash
cd ../frontend
pnpm install
```

### 3. Setup Docker Services

```bash
cd ../
docker-compose up -d
```

This starts:
- **PostgreSQL** on `localhost:5432`
- **Valkey (Redis)** on `localhost:6379`

### 4. Environment Configuration

Create `.env` file in the backend directory:

```env
# Database
DATABASE_URL="postgresql://rehan:rehan@123@localhost:5432/website-maintanence"

# JWT
JWT_SECRET="your-secret-key-here"

# Redis/BullMQ
REDIS_URL="redis://localhost:6379"

# Email (Optional - for alerts)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Frontend API
VITE_BASE_URL="http://localhost:3000"
```

Create `.env` file in the frontend directory:

```env
VITE_BASE_URL=http://localhost:3000
```

### 5. Setup Database

**Generate Prisma Client:**
```bash
cd backend
pnpm exec prisma generate
```

**Run Migrations:**
```bash
pnpm exec prisma migrate dev --name init
```

**Seed Database (Optional):**
```bash
pnpm exec prisma db seed
```

---

## ⚙️ Configuration

### Environment Variables

#### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your-super-secret-key` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `SMTP_HOST` | Email SMTP host | `smtp.gmail.com` |
| `SMTP_PORT` | Email SMTP port | `587` |
| `SMTP_USER` | Email sender address | `your-email@gmail.com` |
| `SMTP_PASS` | Email app password | `xxxx xxxx xxxx xxxx` |
| `NODE_ENV` | Environment mode | `development` or `production` |

#### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_BASE_URL` | Backend API base URL | `http://localhost:3000` |

---

## ▶️ Running the Application

### Development Mode

**Backend (Server + Worker):**
```bash
cd backend
pnpm run dev
# Runs: Express server on :3000 + BullMQ worker
```

**Frontend (Separate Terminal):**
```bash
cd frontend
pnpm run dev
# Starts Vite dev server on :5173
```

### Production Build

**Backend:**
```bash
cd backend
pnpm run build
pnpm run start
```

**Frontend:**
```bash
cd frontend
pnpm run build
# Creates optimized build in dist/
pnpm run preview
```

### Docker Deployment

```bash
# Ensure services are running
docker-compose up -d

# Backend and frontend can be containerized separately
# See Dockerfile in each directory (if present)
```

---

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGc..."
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc..."
}
```

### Website Endpoints

All website endpoints require `Authorization: Bearer <token>` header.

#### List All Websites
```http
GET /api/website/
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "message": "2 websites found",
  "websites": [
    {
      "id": "cuid1",
      "name": "My Blog",
      "url": "https://blog.example.com",
      "status": "UP",
      "responseTime": 145,
      "createdAt": "2025-01-15T10:00:00Z"
    }
  ]
}
```

#### Create Website
```http
POST /api/website
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "My App",
  "url": "https://app.example.com"
}
```

**Response:** `201 Created`

#### Get Website Details
```http
GET /api/website/:id
Authorization: Bearer <token>
```

#### Update Website
```http
PUT /api/website/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "url": "https://updated.example.com"
}
```

#### Delete Website
```http
DELETE /api/website/:id
Authorization: Bearer <token>
```

#### Get Website Status & History
```http
GET /api/website/status/:id
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "message": "Website status successfully fetched",
  "websites": {
    "averageResponseTime": "123.45",
    "currentStatus": "UP",
    "details": [
      {
        "id": "log1",
        "status": "UP",
        "responseTime": 120,
        "checkedAt": "2025-01-15T12:30:00Z"
      }
    ]
  }
}
```

#### Get Alerts
```http
GET /api/website/alerts
Authorization: Bearer <token>
```

---

## 🎨 Frontend Pages

### Landing Page (`/`)
- Hero section with call-to-action
- Feature overview
- Navigation to login/register
- No authentication required

### Login Page (`/login`)
- Email and password form
- Validation with Zod
- Redirect to dashboard on success
- Link to registration

### Register Page (`/register`)
- Name, email, password form
- Password confirmation
- Zod validation
- Auto-login on success

### Home Page (`/home`)
- Dashboard with all monitored websites
- Search/filter functionality
- Cards view (mobile) / Table view (desktop)
- Quick add button
- Status badges (UP/DOWN)
- Last checked timestamps

### Site Detail Page (`/site/:id`)
- Website name and URL
- Current status with color coding
- Average response time
- Interactive line chart (response time history)
- Status history (cards/table)
- Edit and Delete buttons
- Refresh button for manual status check

### Add Website Page (`/add-website`)
- Form with name and URL inputs
- Form validation via Zod
- Real-time error messages
- Submit button with loading state

---

## 🗄️ Database Schema

### User Table
```sql
CREATE TABLE "User" (
  id STRING PRIMARY KEY,
  email STRING UNIQUE,
  name STRING,
  password STRING,
  createdAt DATETIME DEFAULT now()
);
```

### Website Table
```sql
CREATE TABLE "Website" (
  id STRING PRIMARY KEY,
  url STRING UNIQUE,
  name STRING,
  userId STRING FOREIGN KEY,
  createdAt DATETIME DEFAULT now(),
  lastChecked DATETIME,
  status Status (UP | DOWN | UNKNOWN),
  responseTime INTEGER
);
```

### StatusLog Table
```sql
CREATE TABLE "StatusLog" (
  id STRING PRIMARY KEY,
  websiteId STRING FOREIGN KEY,
  status Status,
  responseTime INTEGER,
  checkedAt DATETIME DEFAULT now()
);
```

### Alert Table
```sql
CREATE TABLE "Alert" (
  id STRING PRIMARY KEY,
  websiteId STRING FOREIGN KEY,
  userId STRING FOREIGN KEY,
  message STRING,
  type AlertType (EMAIL | SMS),
  sentAt DATETIME DEFAULT now()
);
```

---

## 🔄 Monitoring System

### How It Works

1. **Website Added:** User adds a website URL via the frontend
2. **Job Queued:** Backend adds a monitoring job to BullMQ queue
3. **Worker Processes:** Background worker picks up the job
4. **Health Check:** Makes HTTP GET request to the website
5. **Status Logged:** Records response time and status to database
6. **User Notified:** Frontend updates dashboard with latest status

### Scheduling

- **Check Interval:** Configurable via `node-cron` (default: every minute)
- **Queue:** Redis-backed BullMQ for reliable job processing
- **Retry Logic:** Failed checks are retried automatically

### Status Indicators

- 🟢 **UP:** Website responded with 2xx-4xx status codes
- 🔴 **DOWN:** Website unreachable or 5xx error
- ⚪ **UNKNOWN:** First check or error during monitoring

---

## 👨‍💻 Development

### Adding a New Feature

1. **Backend:**
   - Add route in `routes/`
   - Create/update Prisma schema
   - Run migration: `pnpm exec prisma migrate dev`
   - Implement business logic in `utils/`

2. **Frontend:**
   - Create page component in `pages/`
   - Add route in `App.tsx`
   - Create Zod schema in `types/schemas/`
   - Update Zustand store in `store/`

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules: `pnpm run lint`
- Format with Prettier (auto-formatting on save)
- Use semantic HTML and accessible components

### Testing

```bash
# Run tests (if configured)
cd backend
pnpm run test

cd ../frontend
pnpm run test
```

---

## 🚢 Deployment

### Heroku Deployment

1. Create Heroku app:
```bash
heroku create my-uptime-app
```

2. Set environment variables:
```bash
heroku config:set DATABASE_URL="..."
heroku config:set JWT_SECRET="..."
heroku config:set REDIS_URL="..."
```

3. Deploy:
```bash
git push heroku main
```

### AWS/DigitalOcean

- Use managed PostgreSQL and Redis services
- Deploy frontend to S3 + CloudFront (AWS) or similar CDN
- Deploy backend as Docker container on EC2 or App Platform

### Docker Compose (Production)

```bash
docker-compose -f docker-compose.yml up -d
```

Ensure `.env` is set up with production values before deployment.

---

## 🐛 Troubleshooting

### Common Issues

#### 1. **Database Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Ensure PostgreSQL is running:
```bash
docker-compose up -d postgres
```

#### 2. **Redis Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:6379
```
**Solution:** Ensure Redis/Valkey is running:
```bash
docker-compose up -d valkey
```

#### 3. **JWT Token Expired**
```
Error: TokenExpiredError
```
**Solution:** Clear local storage and re-login:
```javascript
localStorage.removeItem('website_token');
```

#### 4. **CORS Issues**
```
Error: Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Ensure backend CORS is configured:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
```

#### 5. **Prisma Schema Out of Sync**
```
Error: Database schema is out of sync
```
**Solution:** Reset and re-migrate:
```bash
pnpm exec prisma migrate reset
```

---

## 📚 Additional Resources

- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Prisma ORM Guide](https://www.prisma.io/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [BullMQ Documentation](https://docs.bullmq.io/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

---

## 📝 License

This project is licensed under the ISC License.

---

## 👨‍💼 Author

Created with ❤️ for website monitoring.

**Questions?** Feel free to open an issue or contact the development team.

---

## 🎯 Roadmap

- [ ] Email alerts for downtime
- [ ] SMS notifications
- [ ] Advanced analytics dashboard
- [ ] Uptime SLA reporting
- [ ] API status page
- [ ] Performance metrics (DNS, SSL, etc.)
- [ ] Multi-region monitoring
- [ ] Dark mode UI
- [ ] Mobile app
- [ ] Webhook integrations

---

**Last Updated:** November 26, 2025
