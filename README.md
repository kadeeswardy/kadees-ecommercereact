# TechPulse Shopping 💻
### *Where Innovation Meets Affordability*

A modern, fully responsive e-commerce frontend for premium electronics, built with React.js — featuring smooth animations, persistent cart state, advanced product filtering, and a seamless shopping experience for tech enthusiasts.

🔗 **Live Demo:** [techpulse-ecommerce.vercel.app](https://techpulse-ecommerce.vercel.app)
📂 **Repository:** [github.com/techpulse/techpulse-ecommercereact](https://github.com/techpulse/techpulse-ecommercereact)

---

## Features

- 🛒 **Smart Shopping Cart** — Add, remove, and update quantities with real-time total calculation and persistent state
- 🔍 **Advanced Product Search** — Search and filter electronics by category, brand, price, and specifications
- 💾 **Persistent State** — Cart data and user preferences saved across sessions using `redux-persist`
- 🎨 **Premium Animations** — Smooth page transitions and interactive UI elements powered by Framer Motion
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop devices
- 🧭 **Multi-page Navigation** — Client-side routing with React Router DOM v6
- ⚡ **High Performance** — Optimized images, lazy loading, and efficient rendering

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | UI framework |
| **Redux Toolkit** | Global state management for cart and products |
| **redux-persist** | Cart persistence across browser sessions |
| **React Router DOM v6** | Client-side routing and navigation |
| **Tailwind CSS** | Responsive design and styling |
| **Framer Motion** | Smooth animations and transitions |
| **react-slick** | Product carousel and image slider |
| **Unsplash API** | High-quality product images |

---

## Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/techpulse/techpulse-ecommercereact.git

# 2. Navigate into the project
cd kadees-ecommercereact

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The app will run at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level page components
├── store/            # Redux store, slices, and persist config
├── assets/           # Images and static files
└── App.js            # Root component with routing setup
```

---

## What I Learned

Building this project helped me practice:
- Managing complex UI state with **Redux Toolkit** and handling async flows
- Structuring a multi-page React app with **React Router DOM v6** (nested routes, dynamic params)
- Persisting state across sessions with **redux-persist**
- Building reusable, animated components with **Framer Motion**
- Writing responsive layouts efficiently using **Tailwind CSS**

---

## Roadmap

- [ ] TypeScript migration
- [ ] Product search functionality
- [ ] User authentication
- [ ] Backend integration

---

## Author

**Kadees Wardy Mansour** — Frontend Developer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue)](https://www.linkedin.com/in/kadees-wardy/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-green)](https://my-portfolio-gamma-sage.vercel.app)

---

> Built with React.js · Deployed on Vercel