# DigitAll - React Frontend

Modern React frontend for DigitAll, a comprehensive digitalization agency for SMEs.

## Tech Stack

- **React** 19.1.0 - UI library
- **Vite** 8.0.1 - Build tool and dev server
- **React Router DOM** 7.6.0 - Client-side routing
- **Framer Motion** 12.11.3 - Animations
- **i18next** - Internationalization (ES/EN)
- **Axios** - HTTP client
- **Lucide React** - Icon library

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.jsx                    # App entry point
├── App.jsx                     # Router configuration
├── components/
│   └── layout/
│       ├── Navbar.jsx          # Navigation with mobile menu
│       ├── Navbar.css
│       ├── Footer.jsx          # Footer with social & legal links
│       ├── Footer.css
│       ├── AdminLayout.jsx     # Admin panel wrapper
│       └── AdminLayout.css
├── sections/                   # Homepage sections
│   ├── Hero.jsx + Hero.css           # Hero with animated orbs
│   ├── About.jsx + About.css         # About DigitAll
│   ├── Services.jsx + Services.css   # Service catalog grid
│   ├── Sustainability.jsx + css      # Green initiatives
│   ├── Video.jsx + Video.css         # Embedded YouTube player
│   ├── Location.jsx + Location.css   # Google Maps
│   ├── Team.jsx + Team.css           # Careers / Join us
│   └── CTA.jsx + CTA.css             # Contact CTA
├── pages/
│   ├── Home.jsx                # Homepage (all sections)
│   ├── Login.jsx + Login.css   # Admin login form
│   ├── legal/                  # GDPR compliance pages
│   │   ├── Legal.css           # Shared legal page styles
│   │   ├── LegalNotice.jsx     # Aviso Legal
│   │   ├── Privacy.jsx         # Privacy Policy
│   │   └── Cookies.jsx         # Cookie Policy
│   └── admin/                  # Admin CRM panel
│       ├── AdminDashboard.jsx + css
│       ├── ClientsPage.jsx     # Client management
│       ├── ServicesPage.jsx    # Service management
│       ├── RequestsPage.jsx    # Request management
│       └── AdminCrud.css       # Shared CRUD styles
├── services/
│   └── api.js                  # Axios API client
├── context/
│   ├── AuthContext.jsx         # JWT authentication
│   └── i18n.js                 # i18next configuration
├── locales/
│   ├── es.json                 # Spanish translations
│   └── en.json                 # English translations
└── styles/
    ├── variables.css           # CSS custom properties
    └── global.css              # Global styles & resets
```

## Features

### Homepage Sections

| Section | Description |
|---------|-------------|
| **Hero** | Animated hero with gradient orbs, logo marquee |
| **About** | Company introduction with stats |
| **Services** | 6 service cards with hover effects |
| **Sustainability** | 3 eco-initiative cards, impact stats, SDG badges |
| **Video** | Embedded YouTube player (click to play) |
| **Location** | Google Maps embed with contact details |
| **Team** | Job positions and benefits |
| **CTA** | Contact buttons with Google Forms integration |

### Legal Pages (GDPR Compliance)

- `/legal` - Legal Notice (company info, intellectual property, liability)
- `/privacy` - Privacy Policy (data collection, GDPR rights, security)
- `/cookies` - Cookie Policy (types, table, browser settings)

### Admin Panel

Protected routes requiring JWT authentication:

- `/admin` - Dashboard with statistics
- `/admin/clients` - Client CRUD operations
- `/admin/services` - Service CRUD operations
- `/admin/requests` - Request CRUD operations

### Authentication Flow

1. User logs in via `/login`
2. JWT stored in localStorage
3. AuthContext provides `isAuthenticated()` and `logout()`
4. Protected routes redirect to login if not authenticated
5. API interceptors add Authorization header automatically

## Styling

### Design System

```css
/* Primary Colors */
--cyan-glow: #22d3ee;      /* Primary accent */
--violet-accent: #a855f7;   /* Secondary accent */
--orange-cta: #f97316;      /* CTA buttons */
--green-eco: #10b981;       /* Sustainability */

/* Backgrounds */
--slate-950: #020617;       /* Primary BG */
--slate-900: #0f172a;       /* Secondary BG */
--slate-800: #1e293b;       /* Card BG */

/* Typography */
--font-display: 'Syne', sans-serif;
--font-body: 'DM Sans', sans-serif;
```

### Responsive Breakpoints

```css
/* Mobile first approach */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
```

### Key CSS Files

- `variables.css` - All CSS custom properties
- `global.css` - Resets, typography, utilities
- Component `.css` files - Scoped styles per component

## Internationalization (i18n)

Supported languages:
- Spanish (es) - Default
- English (en)

### Adding Translations

1. Add keys to `src/locales/es.json` and `src/locales/en.json`
2. Use in components: `const { t } = useTranslation(); t('key.path')`

### Translation Structure

```json
{
  "nav": { "home": "...", "about": "..." },
  "hero": { "title": "...", "subtitle": "..." },
  "services": { "title": "...", "items": [...] },
  "legal": { "title": "...", "sections": {...} }
}
```

## API Integration

### Configuration

The Vite proxy forwards `/api` requests to Spring Boot backend:

```js
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true
    }
  }
}
```

### API Services

```js
import { clientsApi, servicesApi, requestsApi, authApi } from './services/api';

// Examples
const clients = await clientsApi.getAll();
const newClient = await clientsApi.create({ name: '...' });
await clientsApi.delete(id);
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (hot reload) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Environment Variables

Create `.env.local` for local overrides:

```env
VITE_API_URL=http://localhost:8080/api
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Code splitting via React.lazy()
- CSS modules for scoped styles
- Optimized images (YouTube thumbnails from CDN)
- Framer Motion with `viewport={{ once: true }}` for scroll animations

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Color contrast compliance

---

## Module Coverage (DAM)

| Module | Implementation |
|--------|----------------|
| Desarrollo de Interfaces | React components, responsive CSS, animations |
| Prog. Multimedia | Embedded video, maps, mobile-optimized |
| Prog. de Servicios | Axios API client, async/await, error handling |
| Sistemas de Gestion | Admin CRM panel, CRUD operations |
| FOL | Legal pages (GDPR compliance) |
| Ingles Tecnico | All comments in English, i18n support |
