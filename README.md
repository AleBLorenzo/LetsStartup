# DigitAll - Let's Startup Together

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Status](https://img.shields.io/badge/status-Active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB)
![Vite](https://img.shields.io/badge/Vite-8.0.1-646CFF)
![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.2-green)

> **DigitAll** is a comprehensive digitalization agency for SMEs, born within the European project **Let's Startup Together**, funded by Erasmus+ and eTwinning.

## Overview

DigitAll transforms neglected internal processes of small and medium enterprises into competitive advantages through advanced, scalable, and professional technological solutions.

### Key Features

- **React Frontend** - Modern SPA with Vite, React Router, Framer Motion animations
- **Responsive Design** - Mobile-first approach with full responsive support
- **Multi-language Support** - Spanish/English with i18next
- **Admin CRM Panel** - Dashboard for managing clients, requests, and services
- **REST API** - Spring Boot backend with SQLite database
- **JWT Authentication** - Secure authentication with access/refresh tokens
- **GDPR Compliance** - Legal pages, privacy policy, cookie policy
- **Sustainability Section** - Eco-coding, paperless office, green hosting initiatives
- **Embedded Video Player** - YouTube integration for company presentation

---

## Module Implementation Table (DAM Curriculum)

This project covers all modules of the **DAM (Desarrollo de Aplicaciones Multiplataforma)** curriculum.

| Module | Name | Implementation | Key Files |
|--------|------|----------------|-----------|
| **1. Acceso a Datos** | Data Access | Full CRUD with Spring Data JPA + SQLite. Entity relationships, repositories, transactions. | `backend-spring/src/main/java/com/digitall/model/*.java`, `repository/*.java` |
| **2. Desarrollo de Interfaces** | Interface Development | React components with professional UI. Responsive design, WCAG accessibility, Framer Motion animations. | `frontend-react/src/components/`, `frontend-react/src/sections/` |
| **3. Prog. Multimedia y Dispositivos Móviles** | Multimedia Programming | Embedded YouTube video player, Google Maps integration, mobile-first responsive design, touch-friendly navigation. | `frontend-react/src/sections/Video.jsx`, `Location.jsx` |
| **4. Prog. de Servicios y Procesos** | Services Programming | REST API with Spring Boot. Async fetch with axios, proper HTTP responses, JWT authentication service. | `backend-spring/src/main/java/com/digitall/controller/*.java`, `frontend-react/src/services/api.js` |
| **5. Sistemas de Gestion Empresarial** | ERP/CRM Systems | Admin panel with dashboard: client management, request tracking, service catalog, statistics. | `frontend-react/src/pages/admin/`, `backend-spring/.../StatsController.java` |
| **6. Empresa e Iniciativa Emprendedora** | Entrepreneurship | Business model visible, service catalog with pricing, sustainability commitment, Erasmus+ context. | `frontend-react/src/sections/Services.jsx`, `Sustainability.jsx` |
| **7. FOL (Formacion y Orientacion Laboral)** | Labor Training | GDPR-compliant legal pages (Legal Notice, Privacy Policy, Cookies), employment section with job offers. | `frontend-react/src/pages/legal/`, `frontend-react/src/sections/Team.jsx` |
| **8. Ingles Tecnico** | Technical English | All code comments in English, README in English, ES/EN language selector with i18next. | All source files, `frontend-react/src/locales/` |

---

## Project Structure

```
LetsStartup/
├── frontend-react/              # React Frontend (Vite)
│   ├── src/
│   │   ├── main.jsx            # App entry point
│   │   ├── App.jsx             # Router configuration
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx  # Navigation with mobile menu
│   │   │       └── Footer.jsx  # Footer with legal links
│   │   ├── sections/           # Homepage sections
│   │   │   ├── Hero.jsx        # Hero section
│   │   │   ├── About.jsx       # About DigitAll
│   │   │   ├── Services.jsx    # Service catalog
│   │   │   ├── Sustainability.jsx  # Green initiatives
│   │   │   ├── Video.jsx       # Embedded video player
│   │   │   ├── Location.jsx    # Google Maps integration
│   │   │   ├── Team.jsx        # Join the team / careers
│   │   │   └── CTA.jsx         # Contact call-to-action
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Homepage
│   │   │   ├── Login.jsx       # Admin login
│   │   │   ├── legal/          # GDPR pages
│   │   │   │   ├── LegalNotice.jsx
│   │   │   │   ├── Privacy.jsx
│   │   │   │   └── Cookies.jsx
│   │   │   └── admin/          # Admin CRM panel
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ClientsPage.jsx
│   │   │       ├── ServicesPage.jsx
│   │   │       └── RequestsPage.jsx
│   │   ├── services/
│   │   │   └── api.js          # API client (axios)
│   │   ├── context/
│   │   │   ├── AuthContext.jsx # JWT authentication
│   │   │   └── i18n.js         # Internationalization config
│   │   ├── locales/
│   │   │   ├── es.json         # Spanish translations
│   │   │   └── en.json         # English translations
│   │   └── styles/
│   │       ├── variables.css   # CSS custom properties
│   │       └── global.css      # Global styles
│   ├── vite.config.js          # Vite configuration
│   └── package.json
│
├── backend-spring/              # Spring Boot Backend
│   ├── pom.xml                 # Maven configuration
│   └── src/main/java/com/digitall/
│       ├── DigitAllApplication.java
│       ├── config/
│       │   ├── SecurityConfig.java
│       │   └── DataInitializer.java
│       ├── controller/
│       │   ├── AuthController.java
│       │   ├── ClientController.java
│       │   ├── ServiceController.java
│       │   ├── RequestController.java
│       │   └── StatsController.java
│       ├── model/
│       │   ├── User.java
│       │   ├── Client.java
│       │   ├── Service.java
│       │   └── Request.java
│       ├── repository/
│       ├── service/
│       └── security/
│
├── frontend/                    # Legacy vanilla JS (deprecated)
├── index.html                   # Legacy website (deprecated)
└── README.md                    # This file
```

---

## Quick Start

### Prerequisites

- **Node.js** 18+ (for React frontend)
- **Java** 21+ (for Spring Boot backend)
- **Maven** 3.8+

### Frontend Setup (React + Vite)

```bash
# Navigate to frontend directory
cd frontend-react

# Install dependencies
npm install

# Start development server
npm run dev
```

The React app will start at `http://localhost:5173` (or next available port).

### Backend Setup (Spring Boot)

```bash
# Navigate to backend directory
cd backend-spring

# Build the project
mvn clean package

# Run the application
mvn spring-boot:run
```

The API server will start at `http://localhost:8080`

### Production Build

```bash
# Build React frontend
cd frontend-react
npm run build

# Build Spring Boot backend
cd backend-spring
mvn clean package -DskipTests
```

---

## API Documentation

### Base URL
```
http://localhost:8080/api
```

### Authentication Endpoints (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | User login |
| POST | `/auth/register` | User registration |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | User logout |

### Protected Endpoints (Require JWT)

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| GET | `/clients` | List all clients | ADMIN, USER |
| POST | `/clients` | Create client | ADMIN, USER |
| GET | `/clients/:id` | Get client | ADMIN, USER |
| PUT | `/clients/:id` | Update client | ADMIN, USER |
| DELETE | `/clients/:id` | Delete client | ADMIN |
| GET | `/requests` | List requests | ADMIN, USER |
| POST | `/requests` | Create request | ADMIN, USER |
| PUT | `/requests/:id` | Update request | ADMIN, USER |
| DELETE | `/requests/:id` | Delete request | ADMIN |
| GET | `/stats` | Dashboard statistics | ADMIN |

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/services` | List services catalog |

### Default Credentials

```
Username: admin
Password: Admin@123!
```

> **Warning**: Change the default password in production!

---

## Design System

### Typography
- **Display**: [Syne](https://fonts.google.com/specimen/Syne) - Bold headings
- **Body**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) - Readable text

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Slate Deep | `#020617` | Primary background |
| Slate Dark | `#0f172a` | Secondary background |
| Cyan Glow | `#22d3ee` | Primary accent |
| Orange CTA | `#f97316` | Call-to-action buttons |
| Violet | `#a855f7` | Secondary accent |
| Green Eco | `#10b981` | Sustainability section |

### Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Desktop | 1024px+ | Full layout |
| Tablet | 768px - 1023px | Adapted grid |
| Mobile | < 768px | Single column |
| Small Mobile | < 480px | Compact |

---

## Technologies Used

### Frontend
- **React** 19.1.0
- **Vite** 8.0.1
- **React Router DOM** 7.6.0
- **Framer Motion** 12.11.3
- **i18next** / **react-i18next**
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Java** 21
- **Spring Boot** 3.2.2
- **Spring Security** 6 (JWT)
- **Spring Data JPA**
- **SQLite** database
- **JJWT** for tokens

---

## Security Features

- **JWT Authentication**: Access tokens (15 min) + Refresh tokens (7 days)
- **Password Hashing**: BCrypt with cost factor 12
- **Account Lockout**: After 5 failed attempts
- **CORS Configuration**: Configured for frontend access
- **Protected Routes**: React Router with AuthContext

---

## New Features (v2.0)

### Sustainability Section
- Eco-Coding practices
- Paperless Office commitment
- Green Hosting initiatives
- SDG alignment badges

### Legal Pages (GDPR)
- `/legal` - Legal Notice (Aviso Legal)
- `/privacy` - Privacy Policy
- `/cookies` - Cookie Policy

### Embedded Video Player
- YouTube integration in Video section
- Click to play without leaving page
- Close button to return to thumbnail

### Improved Responsive Design
- Fixed mobile menu overlay
- Consistent margins across all sections
- No horizontal scroll issues
- Touch-friendly navigation

---

## License

This project is part of the **Let's Startup Together** Erasmus+ initiative.

---

## Credits

- **Project**: Let's Startup Together
- **Funding**: European Commission - Erasmus+ / eTwinning
- **Development**: DAM 2nd Year Students

---

## Links

- [Let's Startup Together](https://letsstartuptogether.eu)
- [Erasmus+](https://erasmus-plus.ec.europa.eu)
- [eTwinning](https://www.etwinning.net)
