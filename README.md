# 🇳🇵 Rojgaar Nepal v2 — MongoDB + Vercel Ready

Advanced Nepal Job Portal connecting job seekers with employers across all 7 provinces.

![Status](https://img.shields.io/badge/status-working-brightgreen) ![Vercel](https://img.shields.io/badge/deploy-Vercel-black) ![MongoDB](https://img.shields.io/badge/database-MongoDB-green)

## ✨ Features
- Browse jobs with filters (category, district, type, experience)
- Apply with cover letter + resume link
- Employer: post jobs, manage applicants
- Admin: dashboard, feature jobs, manage all users
- Nepal-specific: 16 districts, NPR salary, 16 job categories
- 8 sample jobs (Leapfrog, Daraz, Bir Hospital, etc.)
- Persistent MongoDB · Vercel ready

## 🚀 Run Locally
```bash
git clone https://github.com/Namit98-ai/rojgaar-nepal.git
cd rojgaar-nepal && npm install
cp .env.example .env
npm start
# Portal: http://localhost:6000
# Admin:  http://localhost:6000/admin  (admin@rojgaar.com.np / admin123)
```

## ☁️ Deploy to Vercel
1. Push to GitHub → Import on vercel.com
2. Add env vars: `MONGODB_URI`, `JWT_SECRET`
3. Deploy ✅

## ⚙️ Environment Variables
| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret for JWT signing |

## 🔑 Demo Accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@rojgaar.com.np | admin123 |
| Job Seeker | ram@gmail.com | test123 |
| Employer | shyam@company.com | test123 |

## 🛠️ Stack
Node.js · Express · MongoDB · Mongoose · JWT · bcryptjs · Vercel
