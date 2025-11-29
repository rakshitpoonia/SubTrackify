# 📊 SubTrackify - Subscription Management System

<div align="center">

![Node.js](https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/-MongoDB-13aa52?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)

**A full-stack subscription tracker to manage your recurring payments effortlessly**

[Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📑 Table of Contents

- [About The Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Database Models](#-database-models)
- [Security Features](#-security-features)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 About The Project

SubTrackify is a comprehensive subscription management platform designed to help users track, manage, and optimize their recurring subscriptions. Never miss a payment or renewal date again with automated reminders and intelligent tracking.

### Why SubTrackify?

- 💰 **Save Money** - Track all subscriptions in one place and avoid unwanted renewals
- 🔔 **Smart Reminders** - Get automated email notifications before renewal dates
- 📈 **Insights** - Visualize spending patterns across different subscription categories
- 🔒 **Secure** - Enterprise-grade security with JWT authentication and rate limiting

---

## ✨ Key Features

### Backend Capabilities

- 🔐 **JWT Authentication** - Secure user registration and login system
- 📧 **Automated Email Reminders** - Smart notifications sent 7, 5, 2, and 1 day(s) before renewal
- 🛡️ **Advanced Security** - Rate limiting and bot protection via Arcjet
- 🔄 **Workflow Automation** - Powered by Upstash Workflows for reliable reminder delivery
- 📊 **Subscription Analytics** - Track spending, categorize subscriptions, and monitor trends
- 🗃️ **Data Management** - Full CRUD operations with MongoDB and Mongoose

### Frontend Features

- 📱 **Responsive Dashboard** - Clean, modern UI built with React and Tailwind CSS
- 📋 **Subscription Tabs** - Organized views for Active, Expired, and Upcoming renewals
- ⚡ **Real-time Updates** - Instant feedback on all operations
- 🎨 **Intuitive Design** - User-friendly interface with helpful validation messages
- 👤 **Profile Management** - Update account details and manage preferences

---

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **Email Service**: Nodemailer
- **Workflow Engine**: Upstash Workflows
- **Security**: Arcjet (@arcjet/node)

### Frontend

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router

---

## 🏗️ Project Architecture

```
SubTrackify/
│
├── backend/
│   ├── app.js                      # Express application entry point
│   ├── config/                     # Configuration files
│   │   ├── env.js                  # Environment variable loader
│   │   ├── arcjet.js               # Security middleware config
│   │   ├── upstash.js              # Workflow client setup
│   │   └── nodemailer.js           # Email transporter config
│   │
│   ├── controllers/                # Request handlers
│   │   ├── auth.controller.js      # Authentication logic
│   │   ├── user.controller.js      # User operations
│   │   ├── subscription.controller.js  # Subscription CRUD
│   │   └── workflow.controller.js  # Reminder workflow handler
│   │
│   ├── database/                   # Database connection
│   │   └── connect.js              # MongoDB connection helper
│   │
│   ├── middlewares/                # Express middlewares
│   │   ├── auth.middleware.js      # JWT verification
│   │   ├── error.middleware.js     # Global error handler
│   │   └── arcjet.middleware.js    # Rate limiting & bot protection
│   │
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js                 # User model
│   │   └── Subscription.js         # Subscription model
│   │
│   ├── routes/                     # API routes
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── subscription.routes.js
│   │   └── workflow.routes.js
│   │
│   └── utils/                      # Helper functions
│       ├── emailTemplates.js       # Email HTML templates
│       └── sendEmail.js            # Email sender utility
│
└── frontend/
    ├── src/
    │   ├── App.jsx                 # Main app component with routing
    │   ├── main.jsx                # Application entry point
    │   │
    │   ├── api/
    │   │   └── apiConfig.js        # Axios instance & interceptors
    │   │
    │   ├── context/                # React Context providers
    │   │   ├── UserContext.jsx     # User state management
    │   │   └── SubContext.jsx      # Subscription state management
    │   │
    │   ├── pages/                  # Application pages
    │   │   ├── SignIn.jsx
    │   │   ├── SignUp.jsx
    │   │   ├── Home.jsx            # Dashboard
    │   │   ├── Subscriptions.jsx   # Add subscription form
    │   │   └── Settings.jsx        # User settings
    │   │
    │   └── components/             # Reusable components
    │       ├── Layout.jsx
    │       ├── Sidebar.jsx
    │       ├── Header.jsx
    │       ├── SubscriptionCard.jsx
    │       ├── Modal.jsx
    │       └── Spinner.jsx
    │
    └── index.css                   # Global styles
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** - [Local Installation](https://www.mongodb.com/try/download/community) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/rakshitpoonia/SubTrackify.git
   cd SubTrackify
   ```

2. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. **Set up backend environment variables**

   Create a file named `.env.development.local` in the `backend/` directory:

   ```env
   # Server Configuration
   PORT=5500
   NODE_ENV=development
   SERVER_URL=http://localhost:5500

   # Database
   DB_URI=mongodb://localhost:27017/subtrackify
   # Or for MongoDB Atlas:
   # DB_URI=mongodb+srv://username:password@cluster.mongodb.net/subtrackify

   # JWT Authentication
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=7d

   # Arcjet Security (Sign up at https://arcjet.com)
   ARCJET_KEY=your_arcjet_api_key
   ARCJET_ENV=development

   # Upstash Workflows (Sign up at https://upstash.com)
   QSTASH_URL=https://qstash.upstash.io
   QSTASH_TOKEN=your_qstash_token

   # Email Configuration (Gmail App Password)
   EMAIL_PASSWORD=your_gmail_app_password
   ```

2. **Configure frontend API endpoint**

   Update `frontend/src/api/apiConfig.js` if your backend runs on a different port:

   ```javascript
   const API_BASE_URL = "http://localhost:5500";
   ```

### Running the Application

1. **Start the backend server**

   ```bash
   cd backend
   npm run dev
   ```

   Server will start at `http://localhost:5500`

2. **Start the frontend development server**

   ```bash
   cd frontend
   npm run dev
   ```

   Frontend will start at `http://localhost:5173`

3. **Access the application**

   Open your browser and navigate to `http://localhost:5173`

### Important Commands

**Backend**

```bash
npm run dev          # Start development server with nodemon
npm start            # Start production server
npm test             # Run tests (if configured)
```

**Frontend**

```bash
npm run dev          # Start Vite development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

---

## 🔐 Environment Variables

### Required Variables

| Variable         | Description                           | Example                                                        |
| ---------------- | ------------------------------------- | -------------------------------------------------------------- |
| `PORT`           | Backend server port                   | `5500`                                                         |
| `NODE_ENV`       | Application environment               | `development` or `production`                                  |
| `SERVER_URL`     | Public server URL (for workflows)     | `http://localhost:5500`                                        |
| `DB_URI`         | MongoDB connection string             | `mongodb://localhost:27017/subtrackify`                        |
| `JWT_SECRET`     | Secret key for JWT signing            | Random 32+ character string                                    |
| `JWT_EXPIRES_IN` | JWT token expiration time             | `7d`, `24h`, `30m`                                             |
| `ARCJET_KEY`     | Arcjet API key for security           | Get from [Arcjet Dashboard](https://launch.arcjet.com/4g2R2e4) |
| `ARCJET_ENV`     | Arcjet environment                    | `development` or `production`                                  |
| `QSTASH_URL`     | Upstash QStash base URL               | `https://qstash.upstash.io`                                    |
| `QSTASH_TOKEN`   | Upstash authentication token          | Get from [Upstash Console](https://bit.ly/42ealiN)             |
| `EMAIL_PASSWORD` | Gmail app password for sending emails | Generate in Google Account settings                            |

### Getting External Service Credentials

**MongoDB Atlas** (Free tier available)

1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string from "Connect" → "Connect your application"

**Arcjet** (Rate limiting & bot protection)

1. Sign up at [arcjet.com](https://launch.arcjet.com/4g2R2e4)
2. Create a new site
3. Copy your API key from the dashboard

**Upstash** (Workflow automation)

1. Sign up at [upstash.com](https://bit.ly/42ealiN)
2. Create a QStash account
3. Get your token from the QStash dashboard

**Gmail App Password** (For email notifications)

1. Enable 2-Step Verification on your Google Account
2. Go to [Security Settings](https://myaccount.google.com/security)
3. Search for "App passwords"
4. Generate a new app password for "Mail"

---

## 📡 API Documentation

### Base URL

```
Development: http://localhost:5500
Production: <your-deployed-url>
```

### Authentication Endpoints

#### Sign Up

```http
POST /auth/sign-up
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

#### Sign In

```http
POST /auth/sign-in
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Sign Out

```http
POST /auth/sign-out
Authorization: Bearer <token>
```

### User Endpoints (Protected)

#### Get User Profile

```http
GET /users/:id
Authorization: Bearer <token>
```

#### Update User

```http
PUT /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.new@example.com"
}
```

#### Delete User

```http
DELETE /users/:id
Authorization: Bearer <token>
```

### Subscription Endpoints (Protected)

#### Create Subscription

```http
POST /subscriptions
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Netflix",
  "price": 649,
  "currency": "INR",
  "frequency": "monthly",
  "category": "Entertainment",
  "startDate": "2025-01-20T00:00:00.000Z",
  "paymentMethod": "Credit Card"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "subscription": {
      "id": "507f1f77bcf86cd799439012",
      "name": "Netflix",
      "price": 649,
      "currency": "INR",
      "frequency": "monthly",
      "renewalDate": "2025-02-20T00:00:00.000Z",
      "status": "active"
    },
    "workflowRunId": "wfr_abc123xyz"
  }
}
```

#### Get User Subscriptions

```http
GET /subscriptions/user/:userId
Authorization: Bearer <token>
```

#### Delete Subscription

```http
DELETE /subscriptions/:id
Authorization: Bearer <token>
```

#### Get Upcoming Renewals

```http
GET /subscriptions/upcoming-renewals
Authorization: Bearer <token>
```

### Workflow Endpoints

#### Trigger Reminder Workflow

```http
POST /workflows/subscription/reminder
Content-Type: application/json

{
  "subscriptionId": "507f1f77bcf86cd799439012"
}
```

---

## 💾 Database Models

### User Model

```javascript
{
  name: String,           // Required, 2-50 characters
  email: String,          // Required, unique, validated
  password: String,       // Required, hashed with bcrypt
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

### Subscription Model

```javascript
{
  name: String,           // Required
  price: Number,          // Required, >= 0
  currency: String,       // USD, EUR, or INR
  frequency: String,      // daily, weekly, monthly, or yearly
  category: String,       // Entertainment, Productivity, etc.
  paymentMethod: String,  // Required (Credit Card, Debit Card, etc.)
  status: String,         // active, cancelled, or expired
  startDate: Date,        // Required, must be in the past
  renewalDate: Date,      // Auto-calculated from startDate + frequency
  user: ObjectId,         // Reference to User model
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

**Key Features:**

- `renewalDate` is automatically calculated based on `startDate` and `frequency`
- `status` automatically updates to `expired` when renewal date passes
- Cascading delete: When a user is deleted, all their subscriptions are removed

---

## 🔒 Security Features

### Arcjet Protection

SubTrackify implements multi-layered security using Arcjet:

- **Rate Limiting**: Token bucket algorithm prevents API abuse
- **Bot Detection**: AI-powered detection blocks automated attacks
- **Shield Protection**: Additional layer against common vulnerabilities

### Authentication Security

- Passwords hashed using bcrypt with salt rounds
- JWT tokens with configurable expiration
- Protected routes requiring valid authentication
- Automatic token refresh handling

### Input Validation

- Mongoose schema validation on all data models
- Request body validation in controllers
- Sanitization of user inputs
- Error messages that don't leak sensitive information

### CORS Configuration

- Configured to allow only trusted frontend origins
- Prevents cross-origin attacks
- Environment-specific settings

---

## 🎨 Frontend Features

### Dashboard Views

**Active Subscriptions**

- Display all currently active subscriptions
- Quick actions: View details, Delete
- Visual indicators for renewal dates

**Expired Subscriptions**

- Archive of past subscriptions
- Option to reactivate or permanently delete

**Upcoming Renewals**

- Timeline view of subscriptions renewing soon
- Sort by date for better planning

**Insights**

- Monthly spending breakdown
- Category-wise analysis
- Spending trends over time

### User Experience

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Loading States**: Spinners and skeleton screens for better UX
- **Error Handling**: User-friendly error messages with recovery options
- **Form Validation**: Real-time validation with helpful hints
- **Confirmation Modals**: Prevent accidental deletions

---

## 🔄 Workflow System

### Automated Reminder Process

1. **Trigger**: When a subscription is created, a workflow is initiated
2. **Schedule**: The workflow calculates reminder dates (7, 5, 2, 1 day(s) before renewal)
3. **Sleep**: Workflow sleeps until each reminder time
4. **Send**: At each checkpoint, an email reminder is sent via Nodemailer
5. **Completion**: Workflow completes after the final reminder

### Email Templates

Professional, branded email notifications including:

- Subscription details (name, price, renewal date)
- Quick action buttons
- Company branding and footer
- Responsive HTML design

---

## 🧪 Testing the API

### Using cURL

**Create a subscription:**

```bash
curl -X POST http://localhost:5500/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Spotify Premium",
    "price": 119,
    "currency": "INR",
    "frequency": "monthly",
    "category": "Entertainment",
    "startDate": "2025-01-15T00:00:00.000Z",
    "paymentMethod": "UPI"
  }'
```

### Using Postman

1. Import the API collection (if provided)
2. Set the `Authorization` header with your JWT token
3. Test each endpoint with sample data

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

---

## 📄 License

This project is open source and available for personal and commercial use. For specific licensing terms, please contact the project maintainer.

---

## 🙏 Acknowledgments

- **Arcjet** for providing robust security solutions
- **Upstash** for reliable workflow automation
- **MongoDB** for flexible database solutions
- All contributors who have helped improve this project

---

## 📞 Support

Having issues? Here's how to get help:

1. Check the [Troubleshooting](#troubleshooting) section below
2. Search existing GitHub issues
3. Create a new issue with detailed information

### Troubleshooting

**Backend won't start**

- Verify MongoDB is running
- Check all environment variables are set
- Ensure port 5500 is not in use

**Frontend can't connect to backend**

- Confirm backend is running on correct port
- Check CORS configuration in `backend/app.js`
- Verify API_BASE_URL in `frontend/src/api/apiConfig.js`

**Email reminders not working**

- Verify Gmail app password is correct
- Check Upstash credentials
- Ensure SERVER_URL is accessible

**Database connection failed**

- Verify MongoDB connection string
- Check network connectivity
- Ensure database user has proper permissions

---

**Built with ❤️ by Rakshit Poonia**

⭐ Star this repo if you find it helpful!
