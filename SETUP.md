# Lemongrass Kitchen Website - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
npm start
```

---

## Customization

### Update Restaurant Info

Edit these files to add your actual details:

**Homepage** (`pages/index.js`):
- Logo/branding
- Restaurant description
- Hours and location

**Menu** (`pages/menu.js`):
- Add/edit menu items in `menuData` object
- Update prices
- Add your actual dishes

**Reservations** (`pages/reservations.js`):
- Update hours
- Add actual phone number
- Restaurant address

**Contact** (`pages/contact.js`):
- Add phone number
- Add email
- Add address
- Add map embed (Google Maps)

### Add Images

1. Create `public/images/` folder
2. Add restaurant photos
3. Update image paths in components

### Customize Colors

Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#15803d',    // Green
      secondary: '#eab308',  // Yellow
    },
  },
}
```

---

## Deployment to Vercel

### Step 1: Push to GitHub
Your code is already pushed!

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click **New Project**
5. Find and select `lemongrass-kitchen` repository
6. Click **Import**

### Step 3: Configure & Deploy

1. **Framework**: Should auto-detect as Next.js
2. **Build Command**: `npm run build`
3. **Output Directory**: `.next`
4. Click **Deploy**

**Your site goes live in 2-3 minutes!** 🚀

You'll get a URL like: `https://lemongrass-kitchen-xyz.vercel.app`

### Step 4: Add Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click **Domains**
3. Add your domain (e.g., `lemongrasskitchen.com`)
4. Follow DNS setup instructions

---

## Features to Add Later

- [ ] Google Maps embed
- [ ] Email notifications
- [ ] Online ordering
- [ ] Social media links
- [ ] Image gallery
- [ ] Customer reviews

---

## Troubleshooting

**Build fails on Vercel?**
- Check `next.config.js` for errors
- Verify all imports are correct
- Check `.gitignore` isn't excluding important files

**Images not showing?**
- Add to `next.config.js` domains: `images: { domains: ['your-domain.com'] }`
- Use relative paths in `public/` folder

Happy deploying! 🍋