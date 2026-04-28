# Aryavarta - Cultural Heritage Explorer

A modern React + TypeScript + Tailwind CSS application for exploring ancient Indian history, rulers, and dynasties.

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

## 📱 Features

- **Interactive Timeline**: Explore different historical periods from Ancient to Late Modern
- **Interactive Map**: Click on Indian states to learn about rulers from different eras
- **Ruler Search**: Search for specific rulers, dynasties, or regions
- **Knowledge Quiz**: Test your knowledge and earn XP points
- **Voice Narration**: Auto-read ruler descriptions with text-to-speech
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # App header with navigation
│   ├── Footer.tsx       # App footer
│   ├── Timeline.tsx     # Interactive period timeline
│   ├── Map.tsx          # Interactive India map
│   ├── Search.tsx       # Ruler search functionality
│   ├── RulerTiles.tsx   # Featured rulers grid
│   ├── Quiz.tsx         # Knowledge quiz component
│   ├── RulerModal.tsx   # Detailed ruler information modal
│   └── ...
├── data/                # Historical data and datasets
│   ├── historicalData.ts # Main historical periods and rulers
│   └── rulerList.ts     # List of featured rulers
├── hooks/               # Custom React hooks
│   ├── useSpeech.ts     # Text-to-speech functionality
│   └── useLocalStorage.ts # Local storage management
├── pages/               # Main application pages
│   ├── Home.tsx         # Home page with timeline and map
│   ├── QuizPage.tsx     # Quiz page
│   └── Sources.tsx      # Sources and references
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── App.tsx              # Main App component
└── main.tsx             # Application entry point
```

## 🎨 Design System

The app uses a custom color palette inspired by ancient Indian art:

- **Primary**: Rich brown (#8B4513) - representing earth and tradition
- **Secondary**: Gold (#FFD700) - representing prosperity and heritage
- **Accent**: Orange (#FF6B35) - representing energy and culture
- **Background**: Deep blue gradients for a modern, immersive experience

## 🎯 Educational Goals

1. **Cultural Preservation**: Highlight indigenous Indian rulers often overlooked in colonial narratives
2. **Interactive Learning**: Make history engaging through interactive maps and quizzes
3. **Authentic Sources**: Base all information on verified historical sources and inscriptions
4. **Accessibility**: Provide voice narration and responsive design for all users

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Web Speech API** - Text-to-speech functionality

## 📚 Historical Periods Covered

1. **Ancient (600 BCE - 300 CE)**: Mahajanapadas, Mauryas, early regional kingdoms
2. **Classical (300 CE - 600 CE)**: Gupta era, cultural golden age
3. **Medieval (600 CE - 1200 CE)**: Regional kingdoms, Rashtrakutas, Palas
4. **Sultanate (1200 CE - 1526 CE)**: Delhi Sultanate period
5. **Early Modern (1526 CE - 1707 CE)**: Mughal Empire zenith
6. **Late Modern (1707 CE - 1947 CE)**: Maratha rise, British colonial period

## 🎮 Quiz System

- Multiple choice questions about ancient Indian history
- XP point system with local storage persistence
- Immediate feedback with explanations
- Progress tracking and achievements

## 🔊 Accessibility Features

- Text-to-speech for ruler descriptions
- Keyboard navigation support
- ARIA labels for screen readers
- High contrast color scheme
- Responsive design for all screen sizes

## 🤝 Contributing

This project is focused on authentic historical representation of ancient Indian heritage. Contributions should include:

1. Verified historical sources
2. Proper citations and references
3. Respect for cultural sensitivity
4. Academic rigor in research

## 📖 Sources

Our historical data is compiled from:
- Ancient texts (Arthashastra, Rajatarangini, Puranas)
- Historical inscriptions (Junagadh, Allahabad Pillar, Hathigumpha)
- Archaeological evidence
- Scholarly research and modern historical works

## 🌟 Mission

To preserve, celebrate, and share the rich cultural heritage of ancient India through modern technology, making history accessible and engaging for future generations while maintaining historical accuracy and cultural respect.
