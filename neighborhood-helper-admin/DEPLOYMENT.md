# Deployment Guide

This guide covers multiple deployment options for the Neighborhood Helper Admin application.

## Quick Deployment Options

### Option 1: Railway (Full-Stack) - RECOMMENDED
Railway offers easy deployment for both frontend and backend with database included.

#### Steps:
1. **Sign up at [Railway.app](https://railway.app)**
2. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```
3. **Login to Railway:**
   ```bash
   railway login
   ```
4. **Deploy the backend:**
   ```bash
   cd backend
   railway init
   railway add postgresql
   railway deploy
   ```
5. **Deploy the frontend:**
   ```bash
   cd ../frontend
   railway init
   railway deploy
   ```
6. **Set environment variables in Railway dashboard:**
   - Backend: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`
   - Frontend: `NEXT_PUBLIC_API_URL` (your backend Railway URL)

### Option 2: Vercel + Supabase
- **Frontend:** Vercel (free tier available)
- **Backend:** Vercel Functions or Railway
- **Database:** Supabase PostgreSQL (free tier available)

#### Steps:
1. **Deploy Database to Supabase:**
   - Go to [Supabase.com](https://supabase.com)
   - Create new project
   - Copy connection details

2. **Deploy Backend to Vercel:**
   ```bash
   cd backend
   npm install -g vercel
   vercel
   ```

3. **Deploy Frontend to Vercel:**
   ```bash
   cd frontend
   vercel
   ```

### Option 3: Render (Full-Stack)
Free tier available for both frontend and backend.

#### Steps:
1. **Sign up at [Render.com](https://render.com)**
2. **Create PostgreSQL database**
3. **Deploy backend as Web Service**
4. **Deploy frontend as Static Site**

### Option 4: Heroku (Traditional)
Classic platform with PostgreSQL add-on.

#### Steps:
1. **Install Heroku CLI**
2. **Create Heroku apps:**
   ```bash
   cd backend
   heroku create your-app-backend
   heroku addons:create heroku-postgresql:hobby-dev
   
   cd frontend
   heroku create your-app-frontend
   ```

## Environment Variables for Production

### Backend (.env):
```env
NODE_ENV=production
PORT=5000
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=your-database-name
DB_USER=your-database-user
DB_PASSWORD=your-database-password
JWT_SECRET=your-very-secure-jwt-secret-key
FRONTEND_URL=https://your-frontend-url.com
```

### Frontend (.env.local):
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
NEXT_PUBLIC_APP_NAME=Neighborhood Helper Admin
NEXT_PUBLIC_ENV=production
```

## Step-by-Step: Railway Deployment (Easiest)

### 1. Prepare Your Code
```bash
cd C:\Users\Grybit\neighborhood-helper-admin
git init
git add .
git commit -m "Initial commit"
```

### 2. Deploy Backend
```bash
cd backend
railway login
railway init
railway add postgresql
```

This will:
- Create a new Railway project
- Add PostgreSQL database
- Generate database connection variables

### 3. Set Environment Variables
In Railway dashboard, add:
- `JWT_SECRET`: Generate a secure random string
- `NODE_ENV`: production
- `FRONTEND_URL`: (will get from frontend deployment)

### 4. Deploy Backend
```bash
railway deploy
```

### 5. Run Database Migrations
```bash
railway run npm run migrate
```

### 6. Create Admin User
Connect to your Railway database and run:
```sql
INSERT INTO users (email, password_hash, first_name, last_name, role, is_verified) 
VALUES (
  'admin@yourapp.com',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewGdD/5/gKrr8bh2',
  'Super',
  'Admin',
  'super_admin',
  true
);
```

### 7. Deploy Frontend
```bash
cd ../frontend
railway init
```

Set environment variable in Railway:
- `NEXT_PUBLIC_API_URL`: Your backend Railway URL

```bash
railway deploy
```

## Alternative: Manual VPS Deployment

If you have a VPS or dedicated server:

### 1. Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2
```

### 2. Database Setup
```bash
sudo -u postgres psql
CREATE DATABASE neighborhood_helper_admin;
CREATE USER admin_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE neighborhood_helper_admin TO admin_user;
\q
```

### 3. Deploy Application
```bash
# Upload your code to server
scp -r neighborhood-helper-admin user@yourserver:/var/www/

# Install dependencies
cd /var/www/neighborhood-helper-admin/backend
npm install --production

cd /var/www/neighborhood-helper-admin/frontend
npm install
npm run build

# Start services with PM2
cd /var/www/neighborhood-helper-admin/backend
pm2 start npm --name "admin-backend" -- start

cd /var/www/neighborhood-helper-admin/frontend
pm2 start npm --name "admin-frontend" -- start

# Save PM2 processes
pm2 save
pm2 startup
```

### 4. Nginx Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Post-Deployment Checklist

✅ **Backend is accessible** at your deployed URL  
✅ **Database migrations have run successfully**  
✅ **Admin user is created**  
✅ **Frontend connects to backend API**  
✅ **Environment variables are set correctly**  
✅ **HTTPS is enabled** (recommended)  
✅ **Domain name is configured** (optional)  

## Monitoring & Maintenance

### Health Checks
Your app includes a health endpoint: `GET /health`

### Logs
- **Railway**: View in dashboard
- **Vercel**: Check function logs
- **VPS**: Use `pm2 logs`

### Updates
```bash
git pull origin main
npm install
npm run build  # for frontend
pm2 restart all  # for VPS
# or redeploy on cloud platforms
```

## Free Tier Limitations

- **Railway**: 500 hours/month, $5 credit
- **Vercel**: Unlimited static sites, 100GB bandwidth
- **Render**: 750 hours/month
- **Supabase**: 500MB database, 50MB file storage

## Getting Your Live URLs

After deployment, you'll get URLs like:
- **Railway**: `https://your-app-name.up.railway.app`
- **Vercel**: `https://your-app-name.vercel.app`
- **Render**: `https://your-app-name.onrender.com`
- **Heroku**: `https://your-app-name.herokuapp.com`

## Need Help?

1. Check deployment platform documentation
2. Review application logs for errors
3. Verify environment variables
4. Test API endpoints individually
5. Check database connectivity

Choose the deployment option that best fits your needs and budget. Railway is recommended for beginners due to its simplicity and integrated database offering.
