# Project Setup Guide

This project consists of a client-server architecture with the following stack:
- **Client**: React/Vite frontend
- **Server**: Node.js backend running on port 9000
- **Database**: MongoDB
- **Authentication**: Clerk
- **File Storage**: Cloudinary
- **Email**: NodeMailer SMTP

## Prerequisites

Before setting up the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas account)

## Project Structure

```
project-root/
├── client/          # Frontend application
├── server/          # Backend application
└── README.md        # This file
```

## Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-directory>
```

### 2. Install Dependencies

#### For Client:
```bash
cd client
npm install
```

#### For Server:
```bash
cd server
npm install
```

## Environment Variables Setup

### Client Environment Variables

Create a `.env` file in the `client` directory:

```env
# Client Environment Variables (.env in /client directory)
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
VITE_BACKEND_URL=http://localhost:9000
VITE_CURRENCY=USD
```

### Server Environment Variables

Create a `.env` file in the `server` directory:

```env
# Server Environment Variables (.env in /server directory)

# Database
MONGODB_URL=mongodb://localhost:27017/your-database-name
# OR for MongoDB Atlas:
# MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/database-name

# Clerk Authentication Keys
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here
CLERK_WEBHOOK_SECRET=your_clerk_webhook_secret_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# NodeMailer SMTP Configuration
SENDER_EMAIL=your-sender-email@example.com
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
```

## Service Setup Instructions

### 1. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB Community Server
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/your-database-name`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and replace in `MONGODB_URL`

### 2. Clerk Authentication Setup

1. Create account at [Clerk](https://clerk.com/)
2. Create a new application
3. Copy the following keys from your Clerk dashboard:
   - **Publishable Key**: Found in API Keys section
   - **Secret Key**: Found in API Keys section  
   - **Webhook Secret**: Created in Webhooks section

### 3. Cloudinary Setup

1. Create account at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard
3. Copy the following from your dashboard:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

### 4. SMTP Email Setup

Configure your email service provider:

#### Gmail SMTP:
```env
SENDER_EMAIL=your-gmail@gmail.com
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password  # Use App Password, not regular password
```

#### Other SMTP Providers:
- **Outlook**: smtp-mail.outlook.com (Port 587)
- **Yahoo**: smtp.mail.yahoo.com (Port 587)
- **Custom SMTP**: Use your provider's settings

## Running the Application

### Development Mode

#### 1. Start the Server (Backend)
```bash
cd server
npm run server
```
The server will start on http://localhost:9000

#### 2. Start the Client (Frontend)
```bash
cd client
npm run dev
```
The client will start on http://localhost:5173 (or another available port)

### Production Mode

#### Build Client:
```bash
cd client
npm run build
```

#### Start Server:
```bash
cd server
npm start
```

## Verification Steps

1. **Database Connection**: Check server logs for MongoDB connection success
2. **Clerk Authentication**: Test login/signup functionality
3. **Cloudinary**: Test file upload features
4. **Email Service**: Test email sending functionality
5. **Client-Server Communication**: Verify API calls between client and server

## Troubleshooting

### Common Issues:

1. **Port 9000 already in use**:
   ```bash
   # Kill process using port 9000
   lsof -ti:9000 | xargs kill -9
   ```

2. **MongoDB Connection Failed**:
   - Check if MongoDB service is running
   - Verify connection string format
   - Check network connectivity for Atlas

3. **Clerk Authentication Issues**:
   - Verify all Clerk keys are correct
   - Check if domain is added to allowed origins

4. **CORS Issues**:
   - Ensure `VITE_BACKEND_URL` matches server URL
   - Check server CORS configuration

5. **Environment Variables Not Loading**:
   - Ensure `.env` files are in correct directories
   - Restart development servers after changes
   - Check for typos in variable names

## Scripts

### Client Scripts:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Server Scripts:
- `npm run server` - Start development server
- `npm start` - Start production server
- `npm run dev` - Start with nodemon (if configured)

## Additional Notes

- The server runs on port **9000** by default
- Client development server typically runs on port **5173**
- Make sure all environment variables are properly set before running
- Never commit `.env` files to version control
- Use `.env.example` files to share required environment variable structure
