
# HU Stats Guru - Deployment Guide

## Live URL kaise milega?

GitHub par sirf code dalne se app nahi chalti, aapko **GitHub Pages** on karna hoga:

1. Apne GitHub repository mein **Settings** tab par click karein.
2. Left side menu mein **Pages** par click karein.
3. **Build and deployment** section mein **Source** ko "GitHub Actions" par set karein.
4. Niche diye gaye "Static HTML" ya "Vite" template ko select karein (GitHub khud suggest karega).
5. Jab process khatam ho jaye, toh wahi **Pages** section mein aapko upar link dikhega: 
   `https://[your-username].github.io/[your-repo-name]/`

## Local computer par chalane ka tarika:

1. Repository clone karein.
2. Terminal mein `npm install` karein.
3. `npm run dev` chalayein.
4. Browser mein `http://localhost:5173` kholein.

## Features
- **Deterministic Data**: Har filter (e.g. Computer Science 2023) mein data maujood hai.
- **Smart Filters**: GPA, Batch, Shift, aur Rank ke hisab se gehra analysis.
- **Responsive Design**: Mobile aur Desktop dono par behtareen chalta hai.
