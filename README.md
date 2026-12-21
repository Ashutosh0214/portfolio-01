# Portfolio 01

A modern, responsive developer portfolio built with React and Vite. The site presents an introduction, about section, featured projects, experience, testimonials, and a contact form with EmailJS integration.

## Features

- Responsive single-page portfolio layout
- Animated navigation, sections, buttons, and scroll reveals
- Hero, About, Projects, Experience, Testimonials, and Contact sections
- Contact form powered by EmailJS
- Resume and profile assets served from `public/`

## Tech stack

- React 19, Vite, and Tailwind CSS 4
- Framer Motion and GSAP
- Lucide React icons
- EmailJS Browser SDK
- ESLint

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone <repository-url>
cd Portfolio_01
npm install
```

### Environment variables

Create `.env.local` in the project root with your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Do not commit `.env.local` or private credentials to version control.

## Available scripts

```bash
npm run dev       # Start the local development server
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Project structure

```text
public/              Static images, icons, and resume files
src/Components/      Reusable UI components
src/layout/          Navigation and footer
src/sections/        Portfolio page sections
src/App.jsx          Main page composition
src/index.css        Global styles
vite.config.js       Vite and path alias configuration
```

The `@` import alias points to `src`.

## Customization

- Edit the project list in `src/sections/Project.jsx`.
- Update personal details and links in the components under `src/`.
- Replace images and resume files in `public/`.
- Configure EmailJS credentials in `.env.local` before testing the contact form.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static hosting provider. Add the three `VITE_EMAILJS_*` variables to the provider's environment settings for the production contact form.
