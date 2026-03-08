# WATCH IT — Video On Demand (VOD) Web Simulation

A web project simulation of **WATCH IT**, the leading Video On Demand (VOD) platform dedicated to Arabic and Egyptian entertainment. Launched to preserve and showcase the region's rich media heritage while producing modern, high-quality content, it has become the go-to destination for fans of Middle Eastern cinema and drama.

This repository is a front-end training project that mimics the platform’s landing experience, user flows, and a simple admin movie catalog.

---

## Features

- **Landing page** — Hero section, exclusives, and original titles
- **Auth flows** — Sign in, Register, Logout
- **User profile** — My info and watchlist placeholder
- **Movie catalog** — Browse movies (Arabic & international) with sample data
- **Admin panel** — Manage movies (add/edit/delete) when using a backend API

---

## Project structure

```
Web_Training_Project/
├── index.html          # Landing page
├── css/                # Styles (index, home, login, register, admin, userinfo, logout)
├── js/                 # Scripts (home, login, register, admin, userinfo)
├── pages/              # login, register, home, userinfo, admin, logout
├── pictures/           # Logos, icons, landing images
├── moviespic/          # Movie poster images
└── users/
    └── data.json       # Sample users & movies (demo data)
```

---

## How to run

1. **Static (no backend)**  
   Serve the project with any static server so that paths like `/css/`, `/pages/`, `/users/data.json` work.

   Examples:

   - **VS Code:** Install “Live Server” and open `index.html`, or use the provided launch config (Chrome → `http://localhost:8080`).
   - **Python 3:**  
     `python -m http.server 8080`  
     Then open: `http://localhost:8080`
   - **Node:**  
     `npx serve -l 8080`  
     Then open: `http://localhost:8080`

2. **Admin add/edit/delete**  
   The admin page expects a REST API at `http://localhost:3000/movies`. Without it, the catalog still loads from `users/data.json`; only the admin CRUD actions need the backend.

---

## Demo credentials (from `users/data.json`)

| Role  | Email           | Password   |
|-------|-----------------|------------|
| Admin | admin@gmail.com | 00000      |
| User  | kero@gmail.com  | 0123456789 |

*Use only in local/demo environments.*

---

## Tech stack

- HTML5, CSS3, JavaScript (vanilla)
- No frameworks; static assets and optional backend API

---

## License

This is a training/demo project. Content and branding are for educational use only.

© 2025 Watch IT. All Rights Reserved.
