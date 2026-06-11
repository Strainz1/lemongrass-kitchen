# Lemongrass Kitchen - Restaurant Website

A modern, responsive website for Lemongrass Kitchen, an authentic Malaysian restaurant in Canary Wharf, London.

## Features

- 🏠 **Homepage** - Hero banner, highlights, reviews
- 🍜 **Menu** - Organized by category (Malaysian, Starters, Noodles, Curries, etc.)
- 📍 **Location & Hours** - Map, address, opening times
- 📸 **Gallery** - Food photos
- 📞 **Contact** - Reservation form, phone, email
- ⭐ **Reviews** - Display customer ratings
- 📱 **Fully Responsive** - Works on mobile, tablet, desktop

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js API (optional)
- **Database**: MongoDB (optional, for reservations)
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Project Structure

```
├── pages/
│   ├── index.js           # Homepage
│   ├── menu.js           # Menu page
│   ├── reservations.js   # Reservations
│   └── contact.js        # Contact page
├── components/
│   ├── Header.js
│   ├── Footer.js
│   ├── MenuCard.js
│   └── ReviewCard.js
├── public/
│   ├── images/
│   │   ├── hero.jpg
│   │   └── dishes/
│   └── logo.png
├── styles/
│   └── globals.css
└── data/
    └── menu.json         # Menu items
```

## Menu Categories

- 🇲🇾 Malaysian Speciality Dishes
- 🍤 Starters and Side Dishes
- 🍚 Donburi
- 🍛 Rice Dishes
- 🍝 Noodles
- 🥘 Curries

## Customization

1. **Add your logo**: Place in `public/logo.png`
2. **Update menu**: Edit `data/menu.json`
3. **Add photos**: Place in `public/images/dishes/`
4. **Update contact info**: Edit `pages/contact.js`
5. **Customize colors**: Edit `tailwind.config.js`

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to vercel.com
3. Import your repo
4. Click Deploy

Your site will be live in minutes!

## Features to Add

- [ ] Online ordering integration
- [ ] Email notifications for reservations
- [ ] Google Maps integration
- [ ] Social media links
- [ ] Blog for recipes/news
- [ ] Testimonials/video reviews
- [ ] WhatsApp contact button

## License

MIT