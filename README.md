# URL Shortener - MERN Stack Application

A modern, full-stack URL shortening application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🌐 Live Demo

**GitHub Pages Version**: [https://amarasravya.github.io/mern-url-shortener/](https://amarasravya.github.io/mern-url-shortener/)

*Note: The GitHub Pages version uses a public API for URL shortening. For full functionality with database storage, use the complete MERN stack version.*

## 🚀 Features

- **URL Shortening**: Transform long URLs into short, shareable links
- **Real-time Redirects**: Automatic redirection from short URLs to original URLs
- **Visit Tracking**: Monitor how many times each shortened URL has been visited
- **Admin Panel**: View all shortened URLs and their statistics
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Copy to Clipboard**: Easy sharing with one-click copy functionality
- **URL Validation**: Ensures only valid URLs are processed

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: React (with CDN for simplicity)
- **Styling**: Custom CSS with Bootstrap 5
- **Icons**: Font Awesome
- **URL Generation**: Nanoid for unique short codes

## 📋 Prerequisites

Before running this application, make sure you have:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) installed and running locally, or a MongoDB Atlas account
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone or Download the Project

```bash
# If you have the files locally, navigate to the project directory
cd url-shortener-mern
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory (or set environment variables):

```env
MONGODB_URI=mongodb://localhost:27017/url-shortener
PORT=5000
NODE_ENV=development
```

**Note**: If you don't have MongoDB installed locally, you can use MongoDB Atlas:
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Replace the MONGODB_URI in your .env file

### 4. Start the Application

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:5000`

## 🌐 GitHub Pages Deployment

This repository includes a static version that can be deployed to GitHub Pages:

### Automatic Deployment
1. The repository is configured with GitHub Actions for automatic deployment
2. When you push to the `main` branch, it automatically deploys to GitHub Pages
3. The live site will be available at: `https://amarasravya.github.io/mern-url-shortener/`

### Manual Setup (if needed)
1. Go to your repository Settings
2. Navigate to "Pages" in the sidebar
3. Set Source to "GitHub Actions"
4. The workflow will automatically build and deploy your site

### Static vs Full Version
- **Static Version** (`index.html`): Uses TinyURL API, works on GitHub Pages
- **Full Version** (`server.js` + `public/`): Complete MERN stack with database

## 📁 Project Structure

```
url-shortener-mern/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── app.js            # React application
│   └── styles.css        # Custom styling
├── server.js             # Express server and API routes
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🔌 API Endpoints

### POST `/api/shorten`
Creates a shortened URL from a long URL.

**Request Body:**
```json
{
  "originalUrl": "https://www.example.com/very/long/url/path"
}
```

**Response:**
```json
{
  "originalUrl": "https://www.example.com/very/long/url/path",
  "shortUrl": "http://localhost:5000/abc123",
  "shortCode": "abc123"
}
```

### GET `/:shortcode`
Redirects to the original URL when a short code is visited.

### GET `/api/urls`
Returns all shortened URLs (admin endpoint).

### GET `/api/stats/:shortcode`
Returns statistics for a specific shortened URL.

## 🎯 Usage

### Shortening a URL
1. Open the application in your browser
2. Enter a long URL in the input field
3. Click "Shorten URL"
4. Copy the generated short URL

### Admin Panel
1. Click "Show Admin Panel" button
2. View all shortened URLs
3. See visit counts and creation dates
4. Click "Show Details" for individual URL statistics

### Testing Shortened URLs
1. Copy a shortened URL
2. Paste it in a new browser tab
3. You'll be redirected to the original URL

## 🎨 Customization

### Changing the Port
Modify the `PORT` variable in your `.env` file or in `server.js`.

### Styling
Edit `public/styles.css` to customize colors, fonts, and layout.

### Short Code Length
Modify the `nanoid(6)` call in `server.js` to change the length of generated short codes.

## 🚀 Deployment

### Heroku
1. Create a Heroku account
2. Install Heroku CLI
3. Create a new Heroku app
4. Set environment variables in Heroku dashboard
5. Deploy using Git

### Vercel/Netlify
1. Build the frontend: `npm run build`
2. Deploy the `public` folder
3. Deploy the backend separately

### Docker
1. Create a Dockerfile
2. Build and run the container
3. Use Docker Compose for MongoDB

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check your connection string
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Change the PORT in your .env file
- Kill processes using the current port

### Frontend Not Loading
- Check browser console for errors
- Verify all CDN links are accessible
- Ensure the server is running

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review the console logs
3. Ensure all dependencies are installed
4. Verify MongoDB connection

## 🎉 Features Implemented

✅ **Core Requirements:**
- Form to submit long URLs
- Display shortened URLs after submission
- Backend with Node.js + Express + MongoDB
- POST /api/shorten endpoint
- GET /:shortcode redirect endpoint
- Mongoose MongoDB schema

✅ **Bonus Features:**
- Admin panel listing all shortened URLs
- Visit tracking for each short URL
- Beautiful, responsive UI
- Copy to clipboard functionality
- Real-time statistics
- Error handling and validation

This application fully implements the requirements from the LC Corporate Web Development assignment and includes additional features for a professional user experience.
