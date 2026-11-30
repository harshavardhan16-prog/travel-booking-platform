# 🌍 Travulaa - Travel Booking Platform

A full-stack travel booking platform built with React, Java Spring Boot, and MySQL.

---

## 📋 Tech Stack

### Frontend
- React 18 + TypeScript
- Vite 5
- Styled Components
- Framer Motion (Animations)
- Material-UI
- React Router v6
- React Query
- Axios

### Backend
- Java 21
- Spring Boot 3.2
- Spring Security + JWT
- Spring Data JPA
- MySQL 8
- Maven
- Lombok + MapStruct

### Features
- ✅ User Authentication (JWT)
- ✅ User Dashboard
- ✅ Admin Panel
- ✅ Trip Browsing & Search
- ✅ Booking System
- ✅ Custom Trip Requests
- ✅ Gallery & Blog
- ✅ Responsive Design
- ✅ Animated UI

---

## 🚀 Quick Start Guide

### Prerequisites

Make sure you have installed:
- **Java 21** or higher
- **Maven 3.8+**
- **Node.js 18+** and npm
- **MySQL 8.0+**
- **Git**

---

## 📦 Installation Steps

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd Tripx
```

---

### 2️⃣ Setup Database

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE travulaa_db;
exit;

# Load schema
mysql -u root -p travulaa_db < database/schema.sql

# Load sample trip data (24 trips, 10 destinations)
mysql -u root -p travulaa_db < database/seed-data.sql

# Load test user accounts
mysql -u root -p travulaa_db < database/seed-users.sql
```

**Note:** Update MySQL password in `travulaa-backend/src/main/resources/application.yml` if different from `root`

---

### 3️⃣ Start Backend

```bash
cd travulaa-backend
mvn spring-boot:run
```

✅ **Backend will start on:** `http://localhost:8080`

**API Base URL:** `http://localhost:8080/api`

---

### 4️⃣ Start Frontend

Open a **new terminal** window:

```bash
cd travulaa-frontend
npm install
npm run dev
```

✅ **Frontend will start on:** `http://localhost:5173`

---

### 5️⃣ (Optional) Import Postman Collection

For API testing:

```bash
# File location: Travulaa-API.postman_collection.json
# Import this into Postman to test all API endpoints
```

✅ **Includes:** All endpoints + auto token management + test accounts

---

## 🧪 Test Accounts

### Admin Account
```
Email:    admin@travulaa.com
Password: password123
Role:     ADMIN
```

### Staff Account
```
Email:    staff@travulaa.com
Password: password123
Role:     STAFF
```

### Customer Accounts
```
1. Email: john.doe@example.com
   Password: password123
   Name: John Doe

2. Email: jane.smith@example.com
   Password: password123
   Name: Jane Smith

3. Email: priya.sharma@example.com
   Password: password123
   Name: Priya Sharma

4. Email: rahul.verma@example.com
   Password: password123
   Name: Rahul Verma

5. Email: anjali.patel@example.com
   Password: password123
   Name: Anjali Patel
```

---

## 🎯 Testing the Application

### 1. Home Page
- Visit: `http://localhost:5173`
- See animated hero section
- Browse 24 sample trips
- View featured destinations

### 2. User Login
- Click "Login" button in navbar
- Use: `admin@travulaa.com` / `password123`
- Redirects to Dashboard

### 3. Admin Access
- Login as admin
- Click "Admin" button in navbar
- Access admin dashboard with management tools

### 4. User Registration
- Click "Sign Up" link
- Fill in the form
- Auto-login after successful registration
- Redirect to user dashboard

### 5. Browse Trips
- Visit "Trips" page
- Search and filter trips
- Click any trip to see details

---

## 📁 Project Structure

```
Tripx/
├── database/
│   ├── schema.sql          # Database schema
│   ├── seed-data.sql       # Sample trips & destinations
│   └── seed-users.sql      # Test user accounts
│
├── travulaa-backend/       # Java Spring Boot Backend
│   ├── src/main/java/com/travulaa/
│   │   ├── adapter/
│   │   │   ├── in/rest/         # REST Controllers & DTOs
│   │   │   └── out/persistence/ # JPA Entities & Repositories
│   │   ├── application/
│   │   │   ├── domain/          # Domain Models
│   │   │   └── service/         # Business Logic
│   │   ├── configuration/       # Spring Config
│   │   ├── security/            # JWT Utilities
│   │   └── common/exception/    # Exception Handlers
│   ├── src/main/resources/
│   │   ├── application.yml      # Main config
│   │   ├── application-dev.yml  # Dev config
│   │   └── application-prod.yml # Prod config
│   └── pom.xml
│
└── travulaa-frontend/      # React + TypeScript Frontend
    ├── src/
    │   ├── components/
    │   │   ├── auth/            # ProtectedRoute
    │   │   └── common/          # Navbar, Footer, etc.
    │   ├── pages/
    │   │   ├── Auth/            # Login, Signup
    │   │   ├── Dashboard/       # User Dashboard
    │   │   ├── Admin/           # Admin Panel
    │   │   ├── Home/            # Homepage sections
    │   │   ├── Trips/           # Trip listing & details
    │   │   └── ...              # Other pages
    │   ├── contexts/            # AuthContext
    │   ├── services/            # API services
    │   ├── styles/              # Theme & Global styles
    │   └── types/               # TypeScript types
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

---

## 🔧 Configuration

### Backend Configuration

**File:** `travulaa-backend/src/main/resources/application.yml`

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/travulaa_db
    username: root
    password: root  # Update this if different

server:
  port: 8080
  servlet:
    context-path: /api

jwt:
  secret: travulaa-secret-key-change-in-production-min-256-bits-long-secret
  expiration: 86400000  # 24 hours
```

### Frontend Configuration

**File:** `travulaa-frontend/.npmrc`
```
registry=https://registry.npmjs.org/
```

**Environment Variables (optional):**

Create `travulaa-frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **BCrypt Password Hashing** - All passwords encrypted
- **Spring Security** - Role-based access control
- **Protected Routes** - Frontend route guards
- **CORS Configuration** - Configured for localhost
- **SQL Injection Protection** - JPA with prepared statements

---

## 📊 Available Data

After running seed scripts, you'll have:

- ✅ **24 Trips** across 5 categories
- ✅ **10 Destinations** (Manali, Dubai, Maldives, etc.)
- ✅ **7 Test User Accounts** (2 admin, 5 customers)
- ✅ **Sample Reviews & Ratings**
- ✅ **Sample Gallery Images**
- ✅ **Sample Blog Posts**

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Trips
- `GET /api/trips` - Get all trips
- `GET /api/trips/{id}` - Get trip by ID
- `GET /api/trips/slug/{slug}` - Get trip by slug
- `GET /api/trips/featured` - Get featured trips
- `GET /api/trips/search?q={query}` - Search trips
- `GET /api/trips/filter/category/{id}` - Filter by category
- `GET /api/trips/filter/price?min={min}&max={max}` - Filter by price

---

## 📮 Postman Collection

**Ready-to-use Postman collection included!**

**File:** `Travulaa-API.postman_collection.json`

### Import into Postman:
1. Open Postman
2. Click "Import" button
3. Select `Travulaa-API.postman_collection.json`
4. Collection will be imported with all endpoints

### What's Included:
- ✅ **Authentication** - Signup & Login (auto-saves JWT token)
- ✅ **All Trip Endpoints** - Get, Search, Filter
- ✅ **Auto Token Management** - Token saved after login
- ✅ **Pre-configured Examples** - Ready to test
- ✅ **Test Accounts** - Admin & Customer credentials included
- ✅ **Variables** - baseUrl, authToken auto-configured

### Quick Test in Postman:
1. Import the collection
2. Run "Login - Get JWT Token" (uses admin@travulaa.com)
3. Token automatically saved
4. Try any other endpoint (token auto-included)

### Endpoints Organized By:
- **Authentication** (2 endpoints)
- **Trips** (12 endpoints)
- **Examples** (5 complete flows)

---

## 🎨 Features Showcase

### User Features
- Browse trips with search & filters
- View trip details with itinerary
- Create custom trip requests
- View photo gallery
- Read travel blogs
- Contact form
- Newsletter subscription

### Registered User Features
- User dashboard
- Booking history
- Wishlist management
- Write trip reviews
- Profile management

### Admin Features
- Admin dashboard
- Manage trips (CRUD)
- View all bookings
- User management
- Analytics & reports
- Content management

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** Backend won't start
```bash
# Check MySQL is running
mysql -u root -p

# Check if port 8080 is available
lsof -i :8080
```

**Problem:** Database connection error
- Verify MySQL credentials in `application.yml`
- Ensure database `travulaa_db` exists
- Check MySQL is running on port 3306

### Frontend Issues

**Problem:** NPM install fails
```bash
# Clear npm cache and reinstall
npm cache clean --force
cd travulaa-frontend
npm install
```

**Problem:** Frontend won't start
```bash
# Verify Node version (should be 18+)
node --version

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Problem:** Can't login
- Verify backend is running on port 8080
- Check browser console for errors
- Verify test accounts were loaded: `SELECT * FROM users;`

---

## 📱 Access URLs

After starting both backend and frontend:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8080/api
- **API Docs:** http://localhost:8080/v3/api-docs

---

## 🎓 Default Users Summary

| Type | Count | Credentials |
|------|-------|-------------|
| Admin | 2 | admin@travulaa.com, staff@travulaa.com |
| Customer | 5 | john.doe@example.com, jane.smith@example.com, etc. |
| **All passwords** | | **password123** |

---

## 📝 Important Notes

1. **First Time Setup:** Run all 3 SQL scripts in order (schema → seed-data → seed-users)
2. **Database:** Make sure MySQL is running before starting backend
3. **Ports:** Backend uses 8080, Frontend uses 5173
4. **Security:** Change JWT secret before production deployment
5. **NPM Registry:** Project uses public npm registry (configured in `.npmrc`)

---

## 🚀 Quick Test Checklist

- [ ] MySQL database created
- [ ] Schema loaded (20+ tables)
- [ ] Sample data loaded (24 trips)
- [ ] Test users loaded (7 accounts)
- [ ] Backend started successfully
- [ ] Frontend started successfully
- [ ] Can access homepage
- [ ] Can login as admin
- [ ] Can see dashboard
- [ ] Can browse trips

---

## 💡 Tips

- **Use Admin Account** to access all features
- **Create New Account** to test signup flow
- **Browse Trips** to see sample data
- **Check Dashboard** after login
- **Admin Panel** has management tools

---

## 🔄 Daily Startup (After First Setup)

```bash
# Terminal 1 - Backend
cd travulaa-backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd travulaa-frontend
npm run dev
```

Visit: `http://localhost:5173`

Login: `admin@travulaa.com` / `password123`

---

## 📞 Support

If you encounter any issues:

1. Check the Troubleshooting section above
2. Verify all prerequisites are installed
3. Ensure MySQL is running
4. Check backend logs in terminal
5. Check browser console for frontend errors

---

## ✨ Features

- 🔐 JWT Authentication
- 👤 User & Admin Dashboards
- 🗺️ 24 Pre-loaded Trips
- 🌍 10 Destinations
- 🎨 Beautiful Animated UI
- 📱 Fully Responsive
- 🔍 Search & Filters
- ⭐ Reviews & Ratings
- 📸 Photo Gallery
- 📝 Travel Blog
- 📧 Newsletter
- 💬 Contact Form

---

## 🎉 Ready to Go!

Your Travulaa platform is fully set up and ready to use!

**Happy Traveling! 🌍✈️**


