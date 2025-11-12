# Deployment Guide

## 📦 Production Build

### Step 1: Environment Setup
```bash
# Create .env.production file
cp .env.example .env.production

# Update with production values
VITE_API_BASE_URL=https://api.reboo8.com
VITE_CCASS_BASE_URL=https://ccass.reboo8.com
VITE_ENV=production
```

### Step 2: Build
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Option 3: Traditional Web Server (Apache/Nginx)

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name dashboard.reboo8.com;
    root /var/www/reboo8-dashboard/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

**Apache Configuration (.htaccess):**
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>
```

---

## 🔒 Security Checklist

- [ ] Set secure environment variables
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS on backend
- [ ] Implement rate limiting
- [ ] Add CSP headers
- [ ] Enable security headers

---

## 📊 Performance Optimization

### Code Splitting
Already implemented via Vite's automatic code splitting.

### Asset Optimization
```bash
# Images should be optimized before deployment
# Use tools like imagemin or online compressors
```

### CDN Configuration
Upload `/dist/assets/` to CDN and update base URL in `vite.config.js`:

```javascript
export default defineConfig({
  base: 'https://cdn.reboo8.com/',
  // ... rest of config
});
```

---

## 🔍 Monitoring

### Error Tracking
Add Sentry or similar:

```bash
npm install @sentry/react
```

```javascript
// In src/main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.VITE_ENV
});
```

### Analytics
Add Google Analytics or similar:

```javascript
// In src/main.jsx
import ReactGA from 'react-ga4';

ReactGA.initialize('YOUR_GA_ID');
```

---

## 🧪 Pre-Deployment Testing

```bash
# Build and preview locally
npm run build
npm run preview

# Run tests (when implemented)
npm test

# Check build size
npm run build -- --report
```

---

## 📱 Mobile Testing

Test on:
- iOS Safari
- Android Chrome
- Various screen sizes

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
      env:
        VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
    
    - name: Deploy to Vercel
      run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 📝 Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test authentication flow
- [ ] Check API connections
- [ ] Verify mobile responsiveness
- [ ] Test all interactive features
- [ ] Check console for errors
- [ ] Verify SSL certificate
- [ ] Test performance (Lighthouse score)

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### 404 on Refresh
Ensure server is configured for SPA routing (see Nginx/Apache configs above)

### API Connection Issues
- Verify CORS settings on backend
- Check environment variables
- Verify network/firewall settings

---

## 📞 Support

For deployment issues, contact: devops@reboo8.com
