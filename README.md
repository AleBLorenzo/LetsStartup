# DigitAll - Let's Startup Together

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-Active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)
![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.2-green)

> **DigitAll** is a comprehensive digitalization agency for SMEs, born within the European project **Let's Startup Together**, funded by Erasmus+ and eTwinning.

## 🌟 Overview

DigitAll transforms neglected internal processes of small and medium enterprises into competitive advantages through advanced, scalable, and professional technological solutions.

### Features

- **Responsive Website** - Modern, animated, and accessible interface with multi-language support (ES, EN, PL, EL)
- **Admin CRM Panel** - Full dashboard for managing clients, requests, and services
- **REST API** - Complete backend with Spring Boot + SQLite database
- **GDPR Compliance** - Cookie consent, privacy policy, legal notices
- **Mobile Optimized** - Full responsive design with hamburger menu for mobile devices
- **JWT Authentication** - Secure authentication with access/refresh tokens, BCrypt password hashing

---

## 📚 Module Implementation Table

This project covers all modules of the **DAM (Desarrollo de Aplicaciones Multiplataforma)** curriculum.

| Module | Name | Implementation | Files |
|--------|------|----------------|-------|
| **1. Acceso a Datos** | Data Access | ✅ Full CRUD operations with SQLite database using Spring Data JPA + Hibernate. Entity relationships, repositories with custom queries. User and RefreshToken entities for authentication. | `backend-spring/src/main/java/com/digitall/model/*.java`, `backend-spring/src/main/java/com/digitall/repository/*.java` |
| **2. Desarrollo de Interfaces** | Interface Development | ✅ Professional UI with "Digital Pulse" design system. Responsive (mobile-first), WCAG accessible, animations, custom cursor, hamburger menu. Login screen with secure form handling. | `index.html`, `css/style.css`, `frontend/admin/styles.css`, `frontend/admin/app.js` |
| **3. Prog. Multimedia y Dispositivos Móviles** | Multimedia Programming | ✅ Video presentation section with HTML5 video player. Google Maps integration with geolocation API. Mobile-optimized responsive design with touch-friendly menus. | `index.html` (sections: `#presentacion`, `#ubicacion`), JS functions: `playVideo()`, `getLocation()`, `toggleMobileMenu()` |
| **4. Prog. de Servicios y Procesos** | Services Programming | ✅ REST API with Spring Boot. Async processing, proper HTTP responses (200, 201, 400, 404, 500), DTOs, services layer with business logic. JWT authentication service. | `backend-spring/src/main/java/com/digitall/controller/*.java`, `backend-spring/src/main/java/com/digitall/service/*.java` |
| **5. Sistemas de Gestión Empresarial** | ERP/CRM Systems | ✅ Admin CRM panel with dashboard: client management, request tracking, service catalog, statistics, project workflow simulation. Role-based access control (ADMIN/USER). | `frontend/admin/index.html`, `frontend/admin/app.js`, `backend-spring/src/main/java/com/digitall/controller/StatsController.java` |
| **6. Empresa e Iniciativa Emprendedora** | Entrepreneurship | ✅ Business model visible. Service catalog with pricing (€). Value proposition clearly stated. Erasmus+ context documented. | `index.html` (#servicios section), `backend-spring/src/main/java/com/digitall/model/Service.java` (price field) |
| **7. FOL (Formación y Orientación Laboral)** | Labor Training | ✅ GDPR-compliant legal pages: cookie policy, privacy policy, legal notice. Employment section "Únete al equipo" with job offers and conditions. Account lockout protection. | `index.html` (footer, #equipo), cookie consent banner, modals, `User.java` (account lockout) |
| **8. Inglés Técnico** | Technical English | ✅ All code comments in English. README in English. Website with ES/EN/PL/EL language selector. | All source files, `lang/*.json` |

---

## 🏗️ Project Structure

```
LetsStartup/
├── index.html                  # Main website (frontend)
├── css/
│   └── style.css              # Main stylesheet
├── lang/
│   ├── es.json               # Spanish translations
│   ├── en.json               # English translations
│   ├── pl.json               # Polish translations
│   └── el.json               # Greek translations
├── images/                    # Images directory
├── frontend/
│   └── admin/                # Admin CRM Panel
│       ├── index.html         # Admin dashboard (with login screen)
│       ├── styles.css         # Admin styles
│       └── app.js             # Admin JavaScript (with auth)
├── backend-spring/            # Spring Boot Backend
│   ├── pom.xml               # Maven configuration
│   └── src/main/java/com/digitall/
│       ├── DigitAllApplication.java    # Main entry point
│       ├── config/
│       │   ├── SecurityConfig.java    # Spring Security configuration
│       │   └── DataInitializer.java     # Initial data (admin user)
│       ├── controller/
│       │   ├── AuthController.java     # Authentication endpoints
│       │   ├── HealthController.java   # Health check endpoint
│       │   ├── ClientController.java   # Client REST API
│       │   ├── ServiceController.java  # Service REST API
│       │   ├── RequestController.java  # Request REST API
│       │   └── StatsController.java    # Statistics endpoint
│       ├── dto/
│       │   ├── ApiResponse.java        # Generic API response wrapper
│       │   ├── ClientDTO.java          # Client data transfer object
│       │   ├── ServiceDTO.java         # Service data transfer object
│       │   ├── RequestDTO.java         # Request data transfer object
│       │   └── auth/
│       │       ├── LoginRequest.java   # Login request DTO
│       │       ├── RegisterRequest.java # Register request DTO
│       │       ├── RefreshTokenRequest.java # Refresh token request
│       │       └── AuthResponse.java   # Authentication response
│       ├── exception/
│       │   └── GlobalExceptionHandler.java # Exception handling
│       ├── model/
│       │   ├── User.java              # User entity (auth)
│       │   ├── RefreshToken.java      # Refresh token entity
│       │   ├── Client.java            # Client entity
│       │   ├── Service.java          # Service entity
│       │   ├── Request.java          # Request entity
│       │   └── Project.java          # Project entity
│       ├── repository/
│       │   ├── UserRepository.java   # User JPA repository
│       │   ├── RefreshTokenRepository.java # Refresh token repository
│       │   ├── ClientRepository.java # Client JPA repository
│       │   ├── ServiceRepository.java # Service JPA repository
│       │   ├── RequestRepository.java # Request JPA repository
│       │   └── ProjectRepository.java # Project JPA repository
│       ├── security/
│       │   ├── JwtAuthFilter.java           # JWT authentication filter
│       │   └── CustomUserDetailsService.java # User details service
│       └── service/
│           ├── AuthService.java     # Authentication business logic
│           ├── JwtService.java      # JWT token operations
│           ├── ClientService.java   # Client business logic
│           ├── ServiceService.java  # Service business logic
│           ├── RequestService.java  # Request business logic
│           └── StatsService.java    # Dashboard statistics
├── src/main/resources/
│   └── application.properties      # Spring Boot config (JWT, SQLite)
└── README.md                       # This file
```

---

## 🚀 Quick Start

### Prerequisites

- **Java** 21 or higher
- **Maven** 3.8+
- **Spring Boot** 3.2.2

### Backend Setup (Spring Boot)

```bash
# Navigate to backend directory
cd backend-spring

# Build the project
mvn clean package

# Run the application
mvn spring-boot:run

# Or run the JAR directly
java -jar target/digitall-0.0.1-SNAPSHOT.jar
```

The API server will start at `http://localhost:8080`

### Frontend (Website)

Simply open `index.html` in a browser, or use a local server:

```bash
# Using Python
python -m http.server 8081

# Or using Node.js
npx serve . -p 8081
```

**Note:** The website requires a local server for language switching (fetch API CORS). Do not use port 8080 as it's reserved for the backend.

### Admin Panel

After starting the backend:

```
http://localhost:8081/frontend/admin/
```

---

## 📡 API Documentation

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

### Protected Endpoints (Require Authentication)

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| GET | `/clients` | List all clients | ADMIN, USER |
| POST | `/clients` | Create client | ADMIN, USER |
| GET | `/clients/:id` | Get client | ADMIN, USER |
| PUT | `/clients/:id` | Update client | ADMIN, USER |
| DELETE | `/clients/:id` | Delete client | ADMIN |
| GET | `/requests` | List requests | ADMIN, USER |
| POST | `/requests` | Create request | ADMIN, USER |
| GET | `/requests/:id` | Get request | ADMIN, USER |
| PUT | `/requests/:id` | Update request | ADMIN, USER |
| DELETE | `/requests/:id` | Delete request | ADMIN |
| GET | `/stats` | Dashboard statistics | ADMIN |

### Public Endpoints (No Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/services` | List services (public catalog) |
| GET | `/services/:id` | Get service details |

### Authentication Example

```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Admin@123!"}'

# Response:
# {
#   "success": true,
#   "data": {
#     "accessToken": "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9...",
#     "refreshToken": "uuid-refresh-token...",
#     "tokenType": "Bearer",
#     "expiresIn": 900,
#     "user": {
#       "id": 1,
#       "username": "admin",
#       "email": "admin@digitallcanarias.com",
#       "roles": ["ROLE_ADMIN", "ROLE_USER"]
#     }
#   }
# }

# Use access token for protected endpoints
curl http://localhost:8080/api/clients \
  -H "Authorization: Bearer eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9..."

# Refresh token
curl -X POST http://localhost:8080/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"uuid-refresh-token..."}'
```

### API Response Format

All responses follow this structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": [...]
}
```

---

## 📱 Mobile Responsiveness

The website is fully responsive and mobile-optimized:

- **Hamburger Menu** - Mobile navigation with slide-in overlay
- **Responsive Grid** - Cards adapt from 3 columns → 2 columns → 1 column
- **Touch-Friendly** - All interactive elements are easily tappable
- **Fluid Typography** - Uses `clamp()` for responsive font sizes
- **Breakpoints**:
  - Desktop: 1024px+
  - Tablet: 768px - 1023px
  - Mobile: < 768px
  - Small Mobile: < 480px

---

## 🎨 Design System

### Typography
- **Display**: [Syne](https://fonts.google.com/specimen/Syne) - Bold, geometric
- **Body**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) - Modern, readable

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Slate Deep | `#020617` | Primary background |
| Slate Dark | `#0f172a` | Secondary background |
| Cyan Glow | `#22d3ee` | Accent, highlights |
| Orange CTA | `#f97316` | Call-to-action buttons |
| Violet | `#a855f7` | Secondary accent |

### CSS Variables
Located in `css/style.css`:
```css
:root {
    --slate-950: #020617;
    --cyan-glow: #22d3ee;
    --orange-cta: #f97316;
    --violet-accent: #a855f7;
    --font-display: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
}
```

---

## 🌍 Internationalization (i18n)

The website supports 4 languages:
- 🇪🇸 Spanish (es) - Default
- 🇬🇧 English (en)
- 🇵🇱 Polish (pl)
- 🇬🇷 Greek (el)

### Adding New Languages

1. Create `lang/xx.json` with language code
2. Copy structure from `lang/es.json`
3. Translate all values
4. Add language option to the selector in `index.html`

---

## 🔧 Technologies Used

### Frontend
- HTML5 / CSS3 / JavaScript (Vanilla)
- Google Fonts (Syne, DM Sans)
- SVG icons (inline)
- Responsive Mobile Design

### Backend
- Java 17
- Spring Boot 3.2.2
- Spring Security 6 (JWT authentication)
- Spring Data JPA
- Hibernate ORM
- SQLite (via sqlite-jdbc)
- Lombok
- JJWT (JWT library)

### Tools
- Maven
- Git
- VS Code / IntelliJ IDEA
- SQLite (file-based, no installation needed)

---

## 🔐 Security Features

### Authentication
- **JWT Tokens**: Access tokens (15 min) + Refresh tokens (7 days)
- **Password Hashing**: BCrypt with cost factor 12 (OWASP recommended)
- **Token Rotation**: Refresh tokens are one-time use

### Account Protection
- **Account Lockout**: After 5 failed attempts, account locked for 15 minutes
- **IP Tracking**: Refresh tokens store IP and user agent
- **Automatic Refresh**: API automatically refreshes expired tokens

### Security Headers
- X-Frame-Options: DENY (prevents clickjacking)
- X-Content-Type-Options: nosniff
- Strict-Transport-Security: enabled

### Default Credentials
```
Username: admin
Password: Admin@123!
```

⚠️ **IMPORTANT**: Change the default password immediately in production!

---

## 📋 Module Details

### 1. Data Access (Acceso a Datos)
- Spring Data JPA with Hibernate ORM
- SQLite database with sqlite-jdbc driver
- Entity relationships (@OneToMany, @ManyToOne)
- JPA Repositories with custom queries
- Database migrations handled via @PostConstruct
- User and RefreshToken entities for authentication

### 2. Interface Development (Desarrollo de Interfaces)
- "Digital Pulse" aesthetic - Neo-corporate meets organic tech
- Custom cursor with hover effects
- Scroll-triggered animations
- Glassmorphism cards
- Noise texture overlay
- Fully responsive (mobile-first)
- Mobile hamburger menu with slide-in overlay
- Login screen with secure form handling

### 3. Multimedia Programming
- HTML5 `<video>` with custom play button overlay
- Google Maps embed with filter effect
- Geolocation API for directions (GDPR compliant)
- Mobile-optimized layouts with touch-friendly navigation

### 4. Services Programming (REST API)
- Spring Boot REST controllers
- JWT authentication with Spring Security 6
- DTO pattern for data transfer
- Service layer with business logic
- Proper HTTP status codes
- Global exception handling
- CORS configuration for frontend access

### 5. ERP/CRM Systems
- Dashboard with statistics charts
- Client database with status tracking
- Request pipeline management
- Service catalog management
- Role-based access control (ADMIN, USER)
- Protected API endpoints

### 6. Entrepreneurship
- Business model clearly presented
- Service catalog with pricing in EUR
- Erasmus+ and eTwinning context
- Value proposition prominently displayed

### 7. Labor Training (FOL)
- GDPR-compliant cookie consent banner
- Complete privacy policy
- Legal notice
- Cookie policy with table of cookies
- Employment section with job offers
- Account lockout protection (5 attempts)
- Account status tracking (ACTIVE, LOCKED, DISABLED)

### 8. Technical English
- All code commented in English
- README in English
- 4-language website support

---

## 📄 License

This project is part of the **Let's Startup Together** Erasmus+ initiative.

---

## 👥 Credits

- **Project**: Let's Startup Together
- **Funding**: European Commission - Erasmus+ / eTwinning
- **Students**: DAM 2º Año

---

## 🔗 Links

- [Let's Startup Together](https://letsstartuptogether.eu)
- [Erasmus+](https://erasmus-plus.ec.europa.eu)
- [eTwinning](https://www.etwinning.net)
