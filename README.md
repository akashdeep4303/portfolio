# Portfolio Website 🚀

A modern, interactive portfolio website built with React, TypeScript, and Three.js. Features a 3D character model, smooth animations, and a beautiful user interface.

![Portfolio Preview](https://github.com/user-attachments/assets/3c4557e7-6392-4928-b8a9-7b2476ef4edd)

## ✨ Features

- **3D Character Model**: Interactive 3D character using Three.js and React Three Fiber
- **Smooth Animations**: GSAP-powered animations and transitions
- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Beautiful, modern interface with custom cursor effects
- **Sections**: 
  - Landing page with hero section
  - About section
  - Career timeline
  - Work portfolio
  - Tech stack showcase
  - Contact form
- **Performance Optimized**: Lazy loading and code splitting for optimal performance

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Language**: TypeScript 5.5.3
- **Build Tool**: Vite 5.4.1
- **3D Graphics**: 
  - Three.js 0.168.0
  - React Three Fiber 8.17.10
  - React Three Drei 9.120.4
  - React Three Postprocessing 2.16.3
- **Animations**: GSAP 3.12.7
- **Styling**: CSS3
- **Icons**: React Icons 5.3.0
- **Other Libraries**:
  - React Fast Marquee 1.6.5
  - Vercel Analytics 1.4.1

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.x or higher ([Download Node.js](https://nodejs.org/))
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For cloning the repository ([Download Git](https://git-scm.com/))

You can verify your installations by running:

```bash
node --version
npm --version
git --version
```

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/Portfolio-Website-main.git
cd Portfolio-Website-main
```

### Step 2: Install Dependencies

Install all required packages using npm:

```bash
npm install
```

This will install all dependencies listed in `package.json`, including:
- React and React DOM
- TypeScript and type definitions
- Three.js and React Three Fiber
- GSAP and related packages
- Development tools (Vite, ESLint, etc.)

### Step 3: Environment Setup

The project uses Vite's default configuration. No additional environment variables are required for local development.

### Step 4: Start Development Server

Run the development server:

```bash
npm run dev
```

The application will be available at:
- **Local**: `http://localhost:5173`
- **Network**: The terminal will display the network URL (accessible from other devices on your network)

The development server includes:
- Hot Module Replacement (HMR) for instant updates
- Fast refresh for React components
- Source maps for debugging

## 📜 Available Scripts

### Development

```bash
npm run dev
```
Starts the development server with hot reloading. The server runs with `--host` flag, making it accessible on your local network.

### Build

```bash
npm run build
```
Builds the application for production. This command:
1. Compiles TypeScript (`tsc -b`)
2. Bundles the app with Vite
3. Optimizes assets for production
4. Outputs to the `dist` directory

### Preview Production Build

```bash
npm run preview
```
Previews the production build locally. Run this after `npm run build` to test the production version.

### Linting

```bash
npm run lint
```
Runs ESLint to check for code quality and potential issues.

## 📁 Project Structure

```
Portfolio-Website-main/
├── public/
│   ├── draco/              # Draco decoder files for 3D models
│   ├── images/             # Static images (tech stack icons, etc.)
│   └── models/             # 3D model files (character.glb, etc.)
├── src/
│   ├── assets/             # React assets
│   ├── components/         # React components
│   │   ├── Character/      # 3D character component
│   │   │   └── utils/      # Character utilities (animations, lighting, etc.)
│   │   ├── styles/         # CSS stylesheets
│   │   └── utils/          # Component utilities (GSAP, text splitting)
│   ├── context/            # React context providers
│   ├── data/               # Data files
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── eslint.config.js        # ESLint configuration
```

## 🎨 Key Components

- **Landing**: Hero section with animated text
- **About**: Personal information and bio
- **Career**: Timeline of professional experience
- **Work**: Portfolio showcase
- **TechStack**: Technology skills display
- **Contact**: Contact form and information
- **Character**: 3D interactive character model
- **Navbar**: Navigation bar
- **Cursor**: Custom cursor effects

## ⚠️ Important Notes

### GSAP Club Plugins

This project uses **GSAP trial plugins** for development. **Trial plugins cannot be used in production/hosted environments**. 

For production deployment, you need to:
1. Purchase GSAP Club membership: [GSAP Club](https://gsap.com/pricing/)
2. Install GSAP Club plugins: [GSAP Installation Guide](https://gsap.com/docs/v3/Installation/)
3. Replace trial plugins with club plugins in your code

**Current GSAP setup**: The project uses `gsap-trial` package which is suitable for development but not for production hosting.

### 3D Models

The project includes encrypted 3D model files in `public/models/`. Ensure these files are properly configured for your use case.

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Deploy to Vercel

1. Install Vercel CLI (optional):
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to Netlify

### Other Platforms

The `dist` folder can be deployed to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Any web server

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a port:

```bash
npm run dev -- --port 3000
```

### Build Errors

If you encounter TypeScript errors during build:

```bash
# Clean build artifacts
rm -rf dist node_modules/.vite
npm install
npm run build
```

### 3D Model Issues

If 3D models don't load:
- Ensure all files in `public/models/` are present
- Check browser console for errors
- Verify Draco decoder files are in `public/draco/`

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👤 Author

**Moncy Yohannan**
- Portfolio: [Your Portfolio URL]
- GitHub: [@yourusername](https://github.com/yourusername)

---

⭐ If you like this project, please give it a star on GitHub!
