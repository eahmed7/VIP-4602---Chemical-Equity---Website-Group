# VIP Environmental Research Team Website

A modern, responsive website for the VIP (Vertically Integrated Projects) Environmental Research Team at Georgia Tech, built with React, TypeScript, and Tailwind CSS.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Building for Production](#building-for-production)
- [Development Guide](#development-guide)
  - [Code Style](#code-style)
  - [Component Architecture](#component-architecture)
  - [Routing](#routing)
  - [Styling](#styling)
  - [Adding New Pages](#adding-new-pages)
- [Project Status](#project-status)
- [Contributing](#contributing)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Overview

This website serves as the online presence for Georgia Tech's VIP Environmental Research Team. It showcases research groups, team members, publications, and provides information about ongoing projects in environmental science, AI, and technology.

The site features a clean, professional design with Georgia Tech's branding colors (emerald green and stone gray) and provides an intuitive interface for visitors to learn about the team's work.

## Features

- **Multi-page Navigation**: Home, About, Team, Publications, and Contact pages
- **Research Group Organization**: Four distinct research groups (Computer Vision, NLP, Robotics, ML Theory)
- **Team Member Profiles**: Detailed information about team members and leadership
- **Responsive Design**: Mobile-first approach ensuring excellent UX across all devices
- **Dark Mode Support**: Built-in dark theme using Tailwind CSS
- **Modern UI Components**: Leveraging shadcn/ui and Radix UI primitives
- **Fast Performance**: Built with Vite for optimal development and production performance

## Tech Stack

### Core Technologies
- **React 19.1.1**: Modern UI library with latest features
- **TypeScript 5.9.3**: Type-safe JavaScript for better developer experience
- **Vite 7.1.7**: Next-generation frontend tooling for fast development

### UI & Styling
- **Tailwind CSS 4.1.14**: Utility-first CSS framework
- **@tailwindcss/vite**: Vite integration for Tailwind CSS v4
- **Radix UI**: Accessible, unstyled UI primitives
- **Lucide React**: Beautiful, consistent icon set
- **class-variance-authority**: Type-safe component variants
- **tailwind-merge**: Efficient Tailwind class merging

### Routing & Navigation
- **React Router DOM 7.9.4**: Client-side routing with modern features

### Development Tools
- **ESLint**: Code linting with React-specific rules
- **TypeScript ESLint**: TypeScript-aware linting
- **Vite Plugin React**: Fast Refresh support

## Project Structure

```
vipwebsite/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── layout/         # Layout components
│   │   │   ├── Navigation.tsx    # Site navigation header
│   │   │   └── Footer.tsx        # Site footer
│   │   └── ui/             # Reusable UI components (shadcn/ui)
│   │       └── button.tsx        # Button component
│   ├── data/
│   │   └── mockData.ts     # Team members, groups, publications data
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Landing page
│   │   ├── About.tsx       # About the team
│   │   ├── Team.tsx        # Team overview with groups
│   │   ├── TeamGroup.tsx   # Individual research group page
│   │   ├── Publications.tsx # Research publications
│   │   ├── Contact.tsx     # Contact information
│   │   └── Research.tsx    # Research projects (legacy)
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles & Tailwind config
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tsconfig.app.json       # App-specific TypeScript config
├── tsconfig.node.json      # Node-specific TypeScript config
├── vite.config.ts          # Vite configuration
├── eslint.config.js        # ESLint configuration
├── components.json         # shadcn/ui configuration
└── README.md               # This file
```

## Getting Started

### Prerequisites

Ensure you have the following installed on your system:

- **Node.js**: Version 20.0.0 or higher (required by react-router-dom)
- **npm**: Version 8.0.0 or higher (comes with Node.js)
- **Git**: For version control

To check your versions:
```bash
node --version
npm --version
git --version
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.gatech.edu/smurley6/vipwebsite.git
   cd vipwebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   This will install all dependencies listed in `package.json`, including React, TypeScript, Tailwind CSS, and all development tools.

### Development

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

This will:
- Start the Vite dev server
- Open the application at `http://localhost:5173` (or another port if 5173 is busy)
- Enable Fast Refresh for instant updates when you save files
- Provide detailed error messages in the browser

### Building for Production

Create an optimized production build:

```bash
npm run build
```

This will:
1. Run TypeScript compiler to check for type errors
2. Bundle and minify all assets
3. Generate optimized output in the `dist/` directory

To preview the production build locally:

```bash
npm run preview
```

## Development Guide

### Code Style

This project follows standard React and TypeScript best practices:

- **TypeScript**: All components use TypeScript with proper type definitions
- **Functional Components**: Using modern React functional components with hooks
- **ESLint**: Configured with React-specific rules
- **File Naming**:
  - Components: PascalCase (e.g., `Navigation.tsx`)
  - Utilities/data: camelCase (e.g., `mockData.ts`)

Run the linter:
```bash
npm run lint
```

### Component Architecture

#### Layout Components

Located in `src/components/layout/`:

- **Navigation.tsx**: Site-wide navigation header
  - Responsive menu with mobile hamburger
  - Active link highlighting
  - Georgia Tech branding

- **Footer.tsx**: Site-wide footer
  - Contact information
  - Social links
  - Copyright notice

#### UI Components

Located in `src/components/ui/`:

These are shadcn/ui components, which are:
- Unstyled, accessible primitives from Radix UI
- Customized with Tailwind CSS
- Type-safe with TypeScript
- Can be extended or modified as needed

To add new shadcn/ui components, you would typically use their CLI, but can also manually copy component code.

#### Page Components

Located in `src/pages/`:

- **Home.tsx**: Landing page with hero section and overview
- **About.tsx**: Information about the VIP team and mission
- **Team.tsx**: Overview of all research groups
- **TeamGroup.tsx**: Detailed view of a specific research group
- **Publications.tsx**: List of research publications
- **Contact.tsx**: Contact form and information

### Routing

The application uses React Router DOM v7 for client-side routing. Routes are configured in `src/App.tsx`:

```typescript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/team" element={<Team />} />
  <Route path="/team/:slug" element={<TeamGroup />} />
  <Route path="/publications" element={<Publications />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
```

**Dynamic Routes**: The `/team/:slug` route uses URL parameters to display different research groups.

**Navigation**: Use the `Link` component from react-router-dom:
```typescript
import { Link } from 'react-router-dom';

<Link to="/team">View Team</Link>
```

### Styling

#### Tailwind CSS v4

This project uses Tailwind CSS v4 with the Vite plugin. Key features:

- **Utility-First**: Compose designs using utility classes
- **Custom Theme**: Georgia Tech branding colors (emerald/stone)
- **Dark Mode**: Automatic dark mode support
- **Responsive**: Mobile-first responsive design utilities

**Custom Colors** are defined in `src/index.css`:
- Primary: Emerald green shades (Georgia Tech color)
- Background/Foreground: Stone gray shades
- Light and dark mode variants

**Example usage**:
```tsx
<div className="bg-emerald-600 text-white p-4 rounded-lg hover:bg-emerald-700">
  Georgia Tech Colors
</div>
```

#### CSS Variables

Design tokens are defined as CSS custom properties in `src/index.css`:
- `--primary`: Primary brand color
- `--background`: Background color
- `--foreground`: Text color
- And many more...

These automatically adapt for dark mode.

### Adding New Pages

To add a new page to the website:

1. **Create the page component** in `src/pages/`:
   ```typescript
   // src/pages/NewPage.tsx
   export function NewPage() {
     return (
       <div className="container mx-auto px-4 py-8">
         <h1 className="text-4xl font-bold">New Page</h1>
         {/* Page content */}
       </div>
     );
   }
   ```

2. **Add the route** in `src/App.tsx`:
   ```typescript
   import { NewPage } from '@/pages/NewPage';

   // In the Routes component:
   <Route path="/new-page" element={<NewPage />} />
   ```

3. **Add navigation link** in `src/components/layout/Navigation.tsx`:
   ```typescript
   <Link to="/new-page">New Page</Link>
   ```

## Project Status

### Current Progress

✅ **Completed**:
- Basic site structure with routing
- Navigation and footer components
- All main pages (Home, About, Team, Publications, Contact)
- Research group organization
- Team member data structure
- Responsive design
- Dark mode support
- Georgia Tech branding and colors

🚧 **In Progress**:
- Replace mock data with real team information
- Add actual publication data
- Implement contact form functionality
- Add research project details

📋 **Planned**:
- Image uploads for team members
- News/blog section
- Search functionality for publications
- Admin panel for content management
- Integration with Georgia Tech authentication

### Recent Updates

**Latest Commit** (2024-10-27):
- Add VIP Environmental Research Team website structure and pages
- Implement multi-page navigation with React Router
- Create responsive layout with Navigation and Footer components
- Add Home, About, Team, Publications, and Contact pages
- Set up team data structure with research groups and members
- Configure custom emerald/stone color scheme matching Georgia Tech branding

## Contributing

### Workflow

1. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the code style guidelines

3. **Test your changes**:
   ```bash
   npm run dev      # Test in development
   npm run build    # Ensure it builds
   npm run lint     # Check for linting errors
   ```

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Description of your changes"
   ```

5. **Push to the repository**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a pull request** on GitHub Enterprise

### Coding Standards

- Write type-safe TypeScript code
- Use functional components with hooks
- Follow React best practices
- Keep components small and focused
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure responsive design works on all screen sizes

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## Deployment

### Building for Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Test the build locally**:
   ```bash
   npm run preview
   ```

3. **Deploy the `dist/` folder** to your hosting platform

### Deployment Options

The production build (`dist/` folder) can be deployed to:

- **GitHub Pages**: Static site hosting from GitHub
- **Netlify**: Automatic deployment from Git
- **Vercel**: Optimized for React applications
- **Georgia Tech Hosting**: University hosting services
- **Traditional Web Server**: Any server that can serve static files (Apache, Nginx, etc.)

### Environment Considerations

- Ensure Node.js version 20+ is available in production
- Set up proper HTTPS certificates
- Configure proper CORS if using external APIs
- Set up analytics if needed

## Troubleshooting

### Common Issues

**Issue**: `npm install` fails
```bash
# Solution: Clear npm cache and retry
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**Issue**: Port 5173 already in use
```bash
# Solution: Specify a different port
npm run dev -- --port 3000
```

**Issue**: TypeScript errors after pulling new code
```bash
# Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

**Issue**: Build fails with memory error
```bash
# Solution: Increase Node.js memory limit
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

**Issue**: Dark mode not working
- Check that you've imported the global styles in `main.tsx`
- Ensure CSS custom properties are defined in `index.css`
- Verify your system/browser dark mode preference

### Getting Help

- **Documentation**: Check the official docs for [React](https://react.dev), [Vite](https://vitejs.dev), [Tailwind CSS](https://tailwindcss.com)
- **Team**: Contact the development team at [contact information]
- **Issues**: Report bugs via GitHub Issues

## License

This project is maintained by the Georgia Tech VIP Environmental Research Team.

## Acknowledgments

- **Georgia Tech**: For supporting the VIP program
- **shadcn/ui**: For the excellent component library
- **Radix UI**: For accessible UI primitives
- **Tailwind CSS**: For the utility-first CSS framework
- **Vite**: For the blazing-fast build tool

---

**Last Updated**: October 27, 2024
**Maintained By**: VIP Environmental Research Team Development Team
**Contact**: [Your contact information here]
