# Ahmed Abdelaziz Portfolio - Project Instructions

## Project Overview

Modern portfolio website for Ahmed Abdelaziz - Computer Science student from Arab Open University, Cairo, Egypt.

## Design Specifications

- **Font**: Poppins (Google Fonts)
- **Light Mode Background**: #f6f6f6
- **Dark Mode Background**: #0f0f0f
- **Framework**: Next.js with React
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **SEO**: Optimized with proper metadata

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          - Root layout with SEO metadata and theme provider
│   ├── page.tsx            - Home page with hero section
│   └── globals.css         - Global Tailwind styles
├── components/
│   ├── Header.tsx          - Header with name and theme toggle
│   └── ThemeToggle.tsx      - Dark/light mode toggle button component
└── providers/
    └── ThemeProvider.tsx    - Client-side theme management provider
```

## Key Features

1. **SEO Optimized**
   - Proper metadata in layout.tsx
   - Open Graph tags for social sharing
   - Keywords optimized for portfolio discovery

2. **Theme System**
   - Automatic light/dark mode detection
   - Persistent theme preference in localStorage
   - Smooth CSS transitions

3. **Responsive Design**
   - Mobile-first Tailwind CSS approach
   - Flexible layout for all screen sizes

4. **Clean Code**
   - TypeScript for type safety
   - Organized component structure
   - ESLint configuration

## Important Rules

- Use ONLY the specified colors (#f6f6f6 for light, #0f0f0f for dark)
- Use Poppins font exclusively
- No external design libraries except Tailwind CSS
- Keep code clean and well-organized
- Follow React and Next.js best practices
- Maintain TypeScript type safety

## Running the Project

```bash
npm run dev        # Development server
npm run build      # Production build
npm run lint       # Code linting
npm start          # Production server
```

## Development Notes

- ThemeProvider handles theme state on client side
- Header component is sticky and always visible
- All transitions use 300ms duration for consistency
- Color scheme respects system preference on first visit
