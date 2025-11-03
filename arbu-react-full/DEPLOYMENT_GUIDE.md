# ARBU University Website - Deployment Guide

## ✅ Your project is ready for deployment!

The production build has been created successfully in the `dist` folder.

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Steps:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub, GitLab, or Bitbucket
3. Click "Add New Project"
4. Import your repository (or upload the project folder)
5. Vercel will automatically detect it's a Vite project
6. Click "Deploy"
7. Your site will be live in minutes!
8. You can add a custom domain in Project Settings > Domains

**Free Plan Includes:**
- Free custom domain support (yoursite.com)
- Automatic SSL certificate
- Unlimited deployments
- CDN worldwide

---

### Option 2: Netlify

**Steps:**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub, GitLab, or Bitbucket
3. Click "Add new site" > "Import an existing project"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"
7. Add custom domain in Site settings > Domain management

**Free Plan Includes:**
- Custom domain support
- Free SSL
- Continuous deployment

---

### Option 3: GitHub Pages (Free)

**Steps:**
1. Install gh-pages package:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Add to vite.config.js:
   ```javascript
   base: '/repository-name/'
   ```

4. Create GitHub repository and push your code
5. Run: `npm run deploy`
6. Enable GitHub Pages in repository settings

---

### Option 4: Traditional Hosting (Hostinger, GoDaddy, etc.)

**Steps:**
1. Build your project: `npm run build`
2. Upload the contents of the `dist` folder to your hosting via FTP
3. Point your domain to the hosting server
4. Your site will be live!

---

## 🌐 Adding a Custom Domain

### For Vercel/Netlify:
1. Go to your project dashboard
2. Navigate to "Domains" or "Domain Management"
3. Click "Add Domain"
4. Enter your domain name (e.g., arbu.uz or arbu-university.com)
5. Follow the DNS configuration instructions:
   - Add A record or CNAME record as instructed
   - Wait for DNS propagation (usually 5-60 minutes)

### DNS Records Example:
```
Type: A
Name: @
Value: [Provided IP Address]

Type: CNAME
Name: www
Value: [Provided domain]
```

---

## 📋 Before Deployment Checklist

✅ Production build successful (`npm run build`)
✅ No console errors
✅ All images and assets loading correctly
✅ Multi-language functionality working
✅ Responsive design tested
✅ Contact form configured (you may need a backend for form submission)

---

## 🔧 Environment Variables

If you need to add environment variables (for APIs, etc.):

Create `.env.production` file:
```
VITE_API_URL=https://your-api-url.com
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📞 Need Help?

1. Check deployment logs in your hosting dashboard
2. Ensure build command is: `npm run build`
3. Ensure publish directory is: `dist`
4. Check that all routes are redirected to index.html (already configured)

---

## 🎉 Recommended: Vercel

For your ARBU University project, I recommend **Vercel** because:
- Zero configuration needed
- Automatic HTTPS
- Global CDN
- Easy custom domain setup
- Perfect for React/Vite projects
- Free forever for personal/education projects

**Quick Deploy:**
1. Visit: https://vercel.com/new
2. Import your project
3. Deploy in one click!

---

Good luck with your deployment! 🚀
