# Kadees Shopping 🛍️
### *Experience the Better*

A modern, fully responsive e-commerce frontend built with React.js — featuring smooth animations, persistent cart state, and a clean shopping experience.

🔗 **Live Demo:** [kadees-ecommercereact.vercel.app](https://kadees-ecommercereact.vercel.app)
📂 **Repository:** [github.com/kadees/kadees-ecommercereact](https://github.com/kadees/kadees-ecommercereact)

---

## Features

- 🛒 **Shopping Cart** — Add, remove, and update quantities with real-time total calculation
- 🔍 **Product Browsing** — Browse and filter products with a clean, intuitive UI
- 💾 **Persistent State** — Cart data saved across sessions using `redux-persist`
- 🎨 **Smooth Animations** — Page transitions and UI interactions powered by Framer Motion
- 📱 **Fully Responsive** — Works seamlessly on mobile, tablet, and desktop
- 🧭 **Multi-page Navigation** — Client-side routing with React Router DOM v6

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | UI framework |
| **Redux Toolkit** | Global state management |
| **redux-persist** | Cart persistence across sessions |
| **React Router DOM v6** | Client-side routing |
| **Tailwind CSS** | Styling and responsive design |
| **Framer Motion** | Animations and transitions |
| **react-slick** | Product carousel/slider |

---

## Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kadees/kadees-ecommercereact.git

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