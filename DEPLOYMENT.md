# Deploying to Vercel - Step by Step Guide

## Option 1: Deploy via GitHub (Recommended)

### Prerequisites
1. A GitHub account
2. Your code pushed to a GitHub repository

### Steps

#### 1. Push Your Code to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Business Literacy Game"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

#### 2. Sign Up/Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" or "Login"
3. Choose "Continue with GitHub" (easiest option)

#### 3. Import Your Project

1. In Vercel dashboard, click "Add New..." → "Project"
2. Import your GitHub repository
3. Select the repository you just pushed

#### 4. Configure Project Settings

Vercel will auto-detect Next.js. You should see:
- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./` (leave as is)
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

**No changes needed** - just click "Deploy"!

#### 5. Deploy

1. Click "Deploy" button
2. Wait 2-3 minutes for build to complete
3. Your app will be live at: `https://your-project-name.vercel.app`

## Option 2: Deploy via Vercel CLI

### Prerequisites
1. Node.js installed
2. Vercel CLI installed

### Steps

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Login to Vercel

```bash
vercel login
```

#### 3. Deploy

From your project directory:

```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? (Press Enter for default)
- Directory? (Press Enter for `./`)
- Override settings? **No**

#### 4. Production Deploy

```bash
vercel --prod
```

## Your Free Domain

After deployment, Vercel automatically provides:
- **Free domain**: `your-project-name.vercel.app`
- **HTTPS**: Automatically enabled
- **Global CDN**: Fast worldwide access

## Custom Domain (Optional)

To use your own domain:

1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions
4. Vercel will handle SSL certificates automatically

## Environment Variables (If Needed)

If you add environment variables later:

1. Go to Project Settings → Environment Variables
2. Add variables for Production, Preview, and Development
3. Redeploy your project

## Automatic Deployments

Once connected to GitHub:
- **Every push to `main`** → Automatic production deployment
- **Pull requests** → Automatic preview deployments
- **Zero downtime** deployments

## Troubleshooting

### Build Fails

1. Check build logs in Vercel dashboard
2. Common issues:
   - Missing dependencies → Check `package.json`
   - TypeScript errors → Run `npm run build` locally first
   - Missing environment variables → Add them in Vercel settings

### Local Build Test

Before deploying, test locally:

```bash
npm run build
npm start
```

## Vercel Free Tier Limits

- **100GB bandwidth/month**
- **100 serverless function invocations/day**
- **Unlimited projects**
- **Unlimited deployments**
- **Automatic HTTPS**

Perfect for your Business Literacy Game app! 🚀

