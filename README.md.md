# University Stress Measure (USM)

A professional MERN stack web application for collecting, analyzing, and reporting stress-related data from students and employees.

## Features

- 📝 Comprehensive survey form with validation
- 📊 Interactive analytics dashboard with charts
- 🔐 Secure admin authentication (JWT)
- 📈 Export reports (CSV, Word, PDF)
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive design
- 🔍 Search and filter responses
- 📋 View detailed response information

## Tech Stack

**Frontend:** React.js, Tailwind CSS, Recharts, React Hook Form, Axios  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt  
**Export:** PDFKit, docx, json2csv

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Update MongoDB URI and JWT secret
npm run dev