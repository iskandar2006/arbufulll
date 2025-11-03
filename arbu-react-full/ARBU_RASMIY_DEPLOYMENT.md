# 🚀 Deploy to arbu.rasmiy Domain - Step by Step Guide

## ✅ Production Build Ready!

Your ARBU University website is ready to deploy to **arbu.rasmiy** domain.

---

## 📋 Deployment Steps for arbu.rasmiy

### **Option 1: Deploy via Vercel (Recommended - Easiest)**

#### Step 1: Deploy to Vercel
1. Go to **https://vercel.com**
2. Click **"Sign Up"** (use GitHub, GitLab, or Email)
3. After login, click **"Add New Project"**
4. Choose one of these methods:
   - **Method A**: Drag and drop your `arbu-react-full` folder
   - **Method B**: Import from GitHub (if you have it on GitHub)
5. Vercel will auto-detect it's a Vite project
6. Click **"Deploy"**
7. Wait 1-2 minutes for deployment
8. You'll get a temporary URL like: `your-project.vercel.app`

#### Step 2: Add Your Custom Domain (arbu.rasmiy)
1. In your Vercel dashboard, click on your deployed project
2. Go to **"Settings"** → **"Domains"**
3. Click **"Add"** button
4. Enter: `arbu.rasmiy`
5. Vercel will show you DNS configuration instructions

#### Step 3: Configure DNS for arbu.rasmiy
You need to access your domain registrar (where you bought arbu.rasmiy) and add these DNS records:

**For Root Domain (arbu.rasmiy):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**For WWW subdomain (www.arbu.rasmiy):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

6. Save the DNS records
7. Go back to Vercel and click **"Verify"**
8. Wait 5-60 minutes for DNS propagation
9. Your site will be live at **arbu.rasmiy** with FREE SSL certificate!

---

### **Option 2: Deploy via Netlify**

#### Step 1: Deploy to Netlify
1. Go to **https://netlify.com**
2. Sign up with GitHub, GitLab, or Email
3. Click **"Add new site"** → **"Deploy manually"**
4. Drag and drop your entire `dist` folder
5. Wait for deployment (1-2 minutes)
6. You'll get a temporary URL like: `random-name.netlify.app`

#### Step 2: Add Custom Domain
1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter: `arbu.rasmiy`
4. Click **"Verify"**

#### Step 3: Configure DNS
Go to your domain registrar and add:

```
Type: A
Name: @
Value: 75.2.60.5
TTL: 3600

Type: CNAME
Name: www
Value: [your-site].netlify.app
TTL: 3600
```

5. Wait for DNS propagation (5-60 minutes)
6. SSL certificate will be automatically issued!

---

### **Option 3: Traditional Hosting (VPS/Shared Hosting)**

If you have a server or hosting for **arbu.rasmiy**:

#### Step 1: Upload Files
1. Build is already done (in `dist` folder)
2. Connect to your server via FTP/SFTP (using FileZilla, WinSCP, etc.)
3. Upload ALL contents from `dist` folder to your web root directory:
   - Usually: `/public_html/` or `/www/` or `/htdocs/`
4. Make sure to upload:
   - `index.html`
   - `assets/` folder
   - All files from `dist/`

#### Step 2: Configure Web Server

**For Apache (.htaccess):**
Create/edit `.htaccess` file in your web root:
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

**For Nginx:**
Add to your nginx config:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

#### Step 3: Point Domain
1. In your domain registrar, set DNS A record:
```
Type: A
Name: @
Value: [Your Server IP]
TTL: 3600
```

2. Add SSL certificate (Let's Encrypt is free):
   - For cPanel: Use AutoSSL or Let's Encrypt
   - For manual: `sudo certbot --nginx -d arbu.rasmiy -d www.arbu.rasmiy`

---

## 🌐 DNS Configuration Summary

Regardless of hosting choice, you need to configure DNS at your domain registrar (where you bought arbu.rasmiy):

### For Vercel:
```
A Record:
  Name: @
  Value: 76.76.21.21

CNAME Record:
  Name: www
  Value: cname.vercel-dns.com
```

### For Netlify:
```
A Record:
  Name: @
  Value: 75.2.60.5

CNAME Record:
  Name: www
  Value: [your-site].netlify.app
```

### For Your Own Server:
```
A Record:
  Name: @
  Value: [Your Server IP]

CNAME Record:
  Name: www
  Value: arbu.rasmiy
```

---

## ✅ Checklist

Before going live:
- [ ] Production build successful (`npm run build`)
- [ ] All pages working (Home, About, News, Contact, Rektor)
- [ ] Language switcher works (Uzbek, Russian, English)
- [ ] Images loading correctly
- [ ] Responsive design tested
- [ ] Domain DNS configured
- [ ] SSL certificate active (automatic on Vercel/Netlify)

---

## 🔧 Post-Deployment

After deployment to arbu.rasmiy:

1. **Test the website:**
   - Open: `http://arbu.rasmiy`
   - Open: `https://arbu.rasmiy`
   - Open: `https://www.arbu.rasmiy`

2. **Check all pages:**
   - Home page
   - About page
   - News page
   - Contact page
   - Rektor page

3. **Test language switching:**
   - Switch between Uzbek, Russian, English
   - Verify translations work

4. **Mobile testing:**
   - Test on mobile devices
   - Check responsive design

---

## 🎯 Recommended: Use Vercel

**Why Vercel is best for arbu.rasmiy:**
- ✅ FREE forever
- ✅ Automatic SSL certificate
- ✅ Global CDN (fast worldwide)
- ✅ Zero configuration
- ✅ Automatic deployments
- ✅ Perfect for React/Vite
- ✅ Easy custom domain setup
- ✅ No server maintenance needed

**Quick Start:**
1. Visit: https://vercel.com/new
2. Upload your project
3. Add arbu.rasmiy domain
4. Done! 🚀

---

## 📞 Need Help?

If you encounter issues:

1. **DNS not working?**
   - Wait 1 hour for propagation
   - Clear browser cache (Ctrl + Shift + Delete)
   - Try incognito mode

2. **404 errors?**
   - Check vercel.json or netlify.toml is uploaded
   - Verify all redirects configured

3. **Images not loading?**
   - Check image paths in code
   - Verify images are in dist folder

---

## 🎉 Ready to Deploy!

Your project is 100% ready for **arbu.rasmiy** domain!

**Next step:** Choose your hosting method above and follow the steps.

Good luck! 🚀
