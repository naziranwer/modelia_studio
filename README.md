# AI Studio

A modern React web application that simulates an AI-powered image generation studio. Upload images, add creative prompts, and generate stunning AI artwork with advanced style controls.

## ✨ Features

- **Image Upload & Processing**: Drag & drop support with automatic image resizing (≤1920px)
- **Smart Prompt Input**: Intuitive text prompts with live preview
- **Style Selection**: Multiple style options (Editorial, Streetwear, Vintage, Artistic, Minimal)
- **Mock AI Generation**: Realistic API simulation with loading states and error handling
- **Auto-Retry Logic**: Exponential backoff retry system for failed generations
- **Generation History**: Local storage of last 5 generations with click-to-restore
- **Abort Functionality**: Cancel in-flight requests anytime
- **Full Accessibility**: Keyboard navigation, ARIA labels, and screen reader support
- **Responsive Design**: Mobile-first approach with beautiful UI on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ai-studio

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to see the application.

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling with custom design system
- **Radix UI** for accessible component primitives
- **Lucide React** for beautiful icons
- **React Router** for navigation

## 🎨 Design System

The app features a modern dark theme with AI-inspired design elements:

- **Color Palette**: Deep dark backgrounds with vibrant purple-blue gradients
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth transitions with custom glow effects
- **Components**: Consistent button variants and card layouts
- **Accessibility**: High contrast ratios and focus indicators

## 📱 Usage

1. **Upload Image**: Drag & drop or click to upload PNG/JPG files (≤10MB)
2. **Add Prompt**: Describe your creative vision in the text area
3. **Select Style**: Choose from 5 different artistic styles
4. **Generate**: Click the generate button to create AI artwork
5. **View History**: Browse and restore previous generations

## 🔧 Development

### Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── AIStudio.tsx    # Main application component
│   ├── ImageUpload.tsx # File upload handling
│   └── ...
├── lib/                # Utility libraries
│   ├── mockApi.ts      # API simulation
│   ├── storage.ts      # LocalStorage utilities
│   └── imageUtils.ts   # Image processing
├── types/              # TypeScript definitions
├── hooks/              # Custom React hooks
└── pages/              # Page components
```

### Key Features Implementation

- **Error Handling**: Comprehensive error boundaries and user feedback
- **Performance**: Image compression and lazy loading
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels
- **State Management**: React hooks with localStorage persistence
- **API Simulation**: Realistic delays, errors, and retry logic

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run linting
npm run lint
```

## 📦 Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌟 Features Highlights

### Smart Image Processing
- Automatic resizing while maintaining aspect ratio
- Client-side compression to optimize file sizes
- Support for multiple image formats

### Advanced Error Handling
- 20% simulated error rate for realistic testing
- Exponential backoff retry mechanism (max 3 attempts)
- User-friendly error messages and recovery options

### Accessibility First
- Full keyboard navigation support
- Screen reader optimized with proper ARIA labels
- High contrast design for visual accessibility
- Focus management and logical tab order

### Performance Optimized
- Lazy loading for images
- Efficient state management
- Optimized bundle size with tree shaking
- Smooth 60fps animations

## 📄 License

This project is part of a coding assignment for Modelia. All rights reserved.

## 🤖 AI Usage Notes

This project demonstrates modern development practices including the strategic use of AI tools for:
- Code generation and optimization
- Design system creation
- Component architecture planning
- Documentation writing

For detailed AI usage notes, see `AI_USAGE.md`.