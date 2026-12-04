# Mehedi Hasan --- Developer Portfolio

A modern, responsive developer portfolio built with **Next.js**,
**React**, and **Tailwind CSS**. The website presents my professional
profile, technical skills, services, selected projects, development
process, client reviews, FAQs, and contact options.

**Live Website:** [https://developer-mehedi-chi.vercel.app](https://mehedihasanbd.com/)

## About

I am **Mehedi Hasan**, a WordPress & Frontend Developer with 2+ years of
experience and 80+ completed WordPress projects. My work focuses on
building responsive websites, business websites, landing pages, and
e-commerce experiences.

## Features

-   Responsive layout for desktop, tablet, and mobile
-   Dark and light theme support
-   Animated UI elements and scroll-based interactions
-   Dynamic services and project content from the backend API
-   Individual project case-study pages
-   Admin dashboard for managing portfolio content
-   Admin authentication with Better Auth
-   Contact form with server-side validation and rate limiting
-   Dynamic profile information and SEO metadata
-   Dynamic sitemap and robots.txt
-   Image uploads through the backend using ImgBB
-   Reduced-motion support

## Tech Stack

### Frontend

-   Next.js 16 (App Router)
-   React 19
-   TypeScript
-   Tailwind CSS v4
-   HeroUI
-   Framer Motion
-   Lucide React
-   next-themes

### Backend Integration

The frontend connects to a separate backend built with: - Node.js -
Express - MongoDB - Mongoose - Better Auth

## Main Pages

-   `/` --- Home
-   `/services` --- Services
-   `/portfolio` --- Portfolio listing
-   `/portfolio/[slug]` --- Individual project details
-   `/login` --- Admin login
-   `/admin` --- Protected admin dashboard

## Getting Started

### Requirements

-   Node.js compatible with the project dependencies
-   npm
-   Access to the portfolio backend and its MongoDB configuration

### 1. Clone the repository

``` bash
git clone https://github.com/mehedi-web-dev/developer-mehedi.git
cd developer-mehedi
```

If your GitHub repository has a different name, replace
`developer-mehedi` with the actual repository name.

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

``` env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
INTERNAL_BACKEND_URL=http://localhost:5000
```

-   `NEXT_PUBLIC_SITE_URL` is the frontend's canonical site URL.
-   `NEXT_PUBLIC_API_URL` is the API base URL used by the frontend
    configuration.
-   `INTERNAL_BACKEND_URL` is the server-side backend URL used by the
    Next.js proxy.

Do not commit `.env.local` or any file containing secrets.

### 4. Run the development server

Start the separate backend server first, then run:

``` bash
npm run dev
```

Open http://localhost:3000.

## Available Scripts

``` bash
npm run dev
npm run build
npm run start
npm run lint
```

## Backend

The backend is maintained separately. The frontend requires it for
dynamic services, projects, reviews, FAQs, site settings, contact
submissions, and admin operations.

Set `INTERNAL_BACKEND_URL` and `NEXT_PUBLIC_API_URL` to the correct
backend environment.

## Deployment

The frontend is deployed on Vercel:

https://developer-mehedi-chi.vercel.app

For production, configure environment variables in the hosting
provider's project settings. Set `NEXT_PUBLIC_SITE_URL` to the
production frontend URL and `INTERNAL_BACKEND_URL` to the deployed
backend URL. Ensure the backend allows requests from the frontend
origin.

## Featured Project

### SalonBook

A salon booking website showcasing service information and a
booking-oriented customer experience.

**Live Website:** https://salonbook-virid.vercel.app/

## Contact

-   **Name:** Mehedi Hasan
-   **Role:** WordPress & Frontend Developer
-   **Email:** mehedihasan958327@gmail.com
-   **Location:** Noakhali, Bangladesh
-   **Portfolio:** https://developer-mehedi-chi.vercel.app
-   **GitHub:** https://github.com/mehedi-web-dev
-   **LinkedIn:** https://www.linkedin.com/in/mehedi-hasan-dev81/

------------------------------------------------------------------------

Thank you for visiting my portfolio repository.
