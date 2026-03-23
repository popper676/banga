# Banga Web Portal - VPS Deployment Guide

## Quick Start

### 1. SSH into VPS
```bash
ssh root@72.62.246.151
# Password: Bgbghq67@2236
```

### 2. Run Setup Script (First time only)
```bash
# Copy setup script to VPS and run
chmod +x setup-vps.sh
./setup-vps.sh
```

### 3. Upload Project Files
From your local machine (Windows):
```bash
# Using SCP or WinSCP to upload web-portal folder
scp -r web-portal/* root@72.62.246.151:/var/www/banga-portal/
```

Or using rsync:
```bash
rsync -avz --exclude 'node_modules' --exclude '.next' web-portal/ root@72.62.246.151:/var/www/banga-portal/
```

### 4. Configure on VPS
```bash
cd /var/www/banga-portal

# Copy production env file
cp deploy/.env.production .env

# Edit .env - Update NEXT_PUBLIC_APP_URL to your domain/IP
nano .env
# Change: NEXT_PUBLIC_APP_URL=http://72.62.246.151  (or your domain)

# Install dependencies
npm install

# Build the project
npm run build

# Copy deployment files
cp deploy/ecosystem.config.js .
cp deploy/nginx.conf /etc/nginx/sites-available/banga
```

### 5. Configure Nginx
```bash
# Edit nginx config with your domain/IP
nano /etc/nginx/sites-available/banga
# Change server_name to your domain or: server_name 72.62.246.151;

# Enable the site
ln -s /etc/nginx/sites-available/banga /etc/nginx/sites-enabled/

# Remove default site if exists
rm -f /etc/nginx/sites-enabled/default

# Test nginx config
nginx -t

# Restart nginx
systemctl restart nginx
```

### 6. Start Application with PM2
```bash
cd /var/www/banga-portal
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # Auto-start on reboot
```

### 7. (Optional) Setup SSL with Let's Encrypt
```bash
# Only if you have a domain pointing to the VPS
certbot --nginx -d your-domain.com
```

---

## Useful Commands

### Check Application Status
```bash
pm2 status
pm2 logs banga-portal
pm2 logs banga-portal --lines 100
```

### Restart Application
```bash
pm2 restart banga-portal
```

### Update Application
```bash
cd /var/www/banga-portal
git pull  # or upload new files
npm install
npm run build
pm2 restart banga-portal
```

### Check Nginx Logs
```bash
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log
```

---

## Important URLs After Deployment

| URL | Description |
|-----|-------------|
| `http://72.62.246.151/` | Main Dashboard |
| `http://72.62.246.151/dashboard` | Admin Dashboard |
| `http://72.62.246.151/api/debug/firebase` | Test Firebase Connection |
| `http://72.62.246.151/view/[sessionId]` | Photo View Page |

---

## Desktop App Configuration

After VPS is running, update the Desktop App's API URL from Vercel to VPS:

**Old URL:** `https://your-vercel-app.vercel.app`
**New URL:** `http://72.62.246.151` (or your domain with HTTPS)

---

## Troubleshooting

### Application won't start
```bash
cd /var/www/banga-portal
pm2 logs banga-portal --lines 50
# Check for errors in logs
```

### Port 3000 already in use
```bash
pm2 stop all
lsof -i :3000
kill -9 <PID>
pm2 start ecosystem.config.js
```

### Nginx 502 Bad Gateway
```bash
# Check if Next.js is running
pm2 status
# If not running:
pm2 start ecosystem.config.js
```

### Firebase connection error
```bash
# Check .env file has correct FIREBASE_SERVICE_ACCOUNT_KEY
cat /var/www/banga-portal/.env | grep FIREBASE
```
