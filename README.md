# Hello Bolt Demo App

A production-ready demo application showcasing modern web development practices.

## 🚀 Tech Stack

### Frontend
- **React 18** - Latest React features with hooks and concurrent rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Lightning-fast build tool

### Backend
- **Node.js** - Runtime environment
- **Express** - Web application framework

### DevOps
- **Docker** - Containerization with multi-stage builds

## 📦 Features

- ✨ Beautiful gradient-animated background
- 🎯 Animated counter (0-100) with smooth easing
- 🚀 Deploy to Production button with loading states
- 🕐 Real-time clock in footer
- 📱 Fully responsive (Mobile-First)
- 🔌 REST API endpoint (`/api/status`)
- 🐳 Production-ready Docker setup

## 🛠️ Getting Started

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development servers:**
   
   Terminal 1 (Frontend):
   ```bash
   npm run dev
   ```
   
   Terminal 2 (Backend):
   ```bash
   npm run server
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Docker Deployment

1. **Build the Docker image:**
   ```bash
   docker build -t hello-bolt .
   ```

2. **Run the container:**
   ```bash
   docker run -p 3000:3000 hello-bolt
   ```

3. **Access the app:**
   Open `http://localhost:3000` in your browser

## 📡 API Endpoints

### GET `/api/status`
Returns server status and current timestamp.

**Response:**
```json
{
  "status": "online",
  "timestamp": 1234567890,
  "message": "Hello Bolt Backend is running!"
}
```

## 🎨 Design Highlights

- **Immersive gradients** with animated background
- **Glassmorphism effects** on UI elements
- **Smooth animations** using CSS transitions and keyframes
- **Accessibility-compliant** with proper contrast ratios
- **Responsive layout** optimized for all screen sizes

## 📄 License

MIT License - Feel free to use this project as a template!
