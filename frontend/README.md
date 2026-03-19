# Frontend - Let's Startup Together

## Stack
- React 18
- Vite 5
- React Router v6
- TanStack React Query v5
- react-i18next
- Recharts
- Axios

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:8080/api
```

## API Endpoints

The frontend expects these endpoints from the backend:

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/refresh`
- `GET /api/clients`
- `POST /api/clients`
- `PUT /api/clients/:id`
- `DELETE /api/clients/:id`
- `GET /api/requests`
- `GET /api/services`
- `GET /api/stats/dashboard`

## Deployment

The built application is in the `dist/` folder.

### Static Hosting
Upload the contents of `dist/` to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3

### Docker
```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
```

## Routes

- `/` - Home page
- `/admin/login` - Admin login
- `/admin/dashboard` - Dashboard (protected)
- `/admin/clients` - Clients CRUD (protected)
- `/admin/requests` - Requests (protected)
- `/admin/services` - Services (protected)