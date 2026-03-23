#!/bin/bash
set -e

echo "=========================================="
echo "  Banga Web Portal - VPS Setup Script"
echo "=========================================="

apt update && apt upgrade -y

apt install -y curl git nginx certbot python3-certbot-nginx

curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

npm install -g pm2

echo "Node version: $(node -v)"
echo "NPM version: $(npm -v)"
echo "PM2 version: $(pm2 -v)"

mkdir -p /var/www/banga-portal
cd /var/www/banga-portal

echo ""
echo "=========================================="
echo "  VPS Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Upload web-portal files to /var/www/banga-portal"
echo "2. Create .env file with your credentials"
echo "3. Run: npm install"
echo "4. Run: npm run build"
echo "5. Run: pm2 start ecosystem.config.js"
echo "6. Configure nginx with: cp nginx.conf /etc/nginx/sites-available/banga"
echo "7. Enable site: ln -s /etc/nginx/sites-available/banga /etc/nginx/sites-enabled/"
echo "8. Get SSL: certbot --nginx -d your-domain.com"
echo ""
