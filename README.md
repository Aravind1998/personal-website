# Personal Website

A modern, responsive personal website built with React, TypeScript, and Vite.

## Features
- 🌓 **Dark Mode**: Automatically detects system preference and persists user choice.
- 📱 **Responsive Design**: Works on all screen sizes.
- 🎨 **Sleek UI**: Built with Vanilla CSS for performance and flexibility.
- 🚀 **GitHub Pages Ready**: Easy deployment script included.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run locally**:
   ```bash
   npm run dev
   ```

3. **Customize**:
   - Update your information in `src/components/Hero.tsx`.
   - Add your projects and blog posts in `src/data/mockData.ts`.
   - Update the base path in `vite.config.ts` to match your repository name.

## Deployment

1. Make sure your project is a Git repository and pushed to GitHub.
2. Update `vite.config.ts` `base` property with your repository name:
   ```typescript
   base: '/your-repo-name/'
   ```
3. Run the deployment script:
   ```bash
   npm run deploy
   ```

## Tech Stack
- React 19
- TypeScript
- Vite
- Lucide React (Icons)
- Vanilla CSS
