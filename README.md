# NEMESIS 2025 - Frontend

This is the frontend-only version of the NEMESIS 2025 symposium website, optimized for deployment on Vercel.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI components
│   │   ├── hero-section.tsx
│   │   ├── navigation.tsx
│   │   └── ...
│   ├── pages/              # Page components
│   ├── lib/                # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## 🛠 Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible UI components
- **Framer Motion** - Animations
- **React Query** - Data fetching
- **Wouter** - Lightweight routing

## 🎨 Features

- ✅ Fully responsive design
- ✅ Modern glassmorphism UI
- ✅ Smooth animations and transitions
- ✅ Optimized for mobile and desktop
- ✅ SEO-friendly
- ✅ Fast loading with Vite
- ✅ TypeScript for better development experience

## 🚀 Deployment

This project is optimized for deployment on Vercel:

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Vercel will automatically detect it as a Vite project
4. Deploy with zero configuration

### Manual Deployment

```bash
# Build the project
npm run build

# The dist/ folder contains the production build
# Upload the contents to your hosting provider
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Development

The project uses modern development tools:

- **Hot Module Replacement** for instant updates
- **TypeScript** for type checking
- **ESLint** for code quality
- **Prettier** for code formatting

## 📄 License

MIT License - see LICENSE file for details.
