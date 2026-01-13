# 🛍️ ClothingStore – MERN E-Commerce Application

ClothingStore is a simple e-commerce web application built using the **MERN stack (MongoDB, Express, React, Node.js)**.  
It allows users to browse clothing products, view product details, add items to a shopping cart with size selection, and manage their cart per user.

---

## 📌 Features

- User Registration & Login (JWT Authentication)
- Browse products
- View product details
- Select size and add products to cart
- Shopping cart saved **per user (MongoDB)**
- Update quantities and remove items from cart
- Responsive and clean UI (Bootstrap)

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router DOM
- Axios
- Bootstrap

### Backend
- Node.js
- Express.js
- MongoDB (Cloud)
- Mongoose
- JSON Web Tokens (JWT)

---

## 📁 Project Structure
```
clothing-ecommerce/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── seeder.js
│   └── server.js
│
├── frontend/
│   ├── build/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│
└── README.md
```

---

## ⚙️ Prerequisites

Before running the project, make sure you have:
- Node.js (v18 or later)
- npm or yarn
- MongoDB Atlas account (cloud database)

---

## 🔐 Environment Variables

Create a `.env` file inside the **backend** folder and add the following:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

---

## 🚀 How to Run the Project Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/SahanWijerathne00/clothing-ecommerce.git
cd clothing-ecommerce
```

### 2️⃣ Run Backend Server
```bash
cd backend
npm install
npm run dev
```

Backend will start on:
```
http://localhost:5000
```

### 3️⃣ Seed Database (Optional)

To populate the database with sample products:
```bash
cd backend
node seeder.js
```

### 4️⃣ Run Frontend Application

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend will start on:
```
http://localhost:3000
```

---

## 🔄 API Configuration

The frontend uses Axios with the following base URL:
```
http://localhost:5000/api
```

---

## 📂 Key Directories

### Backend
- **config/** - Database and environment configuration
- **controllers/** - Request handlers and business logic
- **data/** - Sample/seed data for the database
- **middleware/** - Authentication and error handling middleware
- **models/** - Mongoose schemas (User, Product, Cart, etc.)
- **routes/** - API endpoint definitions
- **utils/** - Helper functions and utilities

### Frontend
- **api/** - Axios configuration and API calls
- **components/** - Reusable React components
- **context/** - React Context for state management
- **pages/** - Main page components (Home, Product, Cart, etc.)
