# Tailwind CSS v4 Custom Colors Fix Guide

## Problem
You were getting the error: `Cannot apply unknown utility class 'bg-gov-blue'`

## Root Cause
You're using Tailwind CSS v4, which uses CSS-based configuration instead of JavaScript configuration.

## Solution Applied

### 1. Updated CSS Configuration (src/index.css)
```css
@import "tailwindcss";

@theme {
  --color-gov-blue: #1E40AF;
  --color-gov-light: #3B82F6;
  --color-gov-gray: #6B7280;
  --color-gov-dark-blue: #1E3A8A;
  --color-gov-light-gray: #F3F4F6;
  --color-gov-yellow: #F59E0B;
  --color-gov-green: #10B981;
  --color-gov-red: #EF4444;
}
```

### 2. Updated PostCSS Configuration (postcss.config.js)
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    'autoprefixer': {},
  },
}
```

## JSX Usage Examples

### Using Custom Colors
```jsx
// Background colors
<div className="bg-gov-blue">Blue background</div>
<div className="bg-gov-light">Light blue background</div>
<div className="bg-gov-gray">Gray background</div>

// Text colors
<p className="text-gov-blue">Blue text</p>
<p className="text-gov-light">Light blue text</p>
<p className="text-gov-gray">Gray text</p>

// Border colors
<button className="border-2 border-gov-blue">Blue border</button>

// Hover states
<button className="bg-gov-blue hover:bg-gov-dark-blue">
  Hover to darken
</button>
```

### Complete Component Example
```jsx
const GovCard = ({ title, description }) => {
  return (
    <div className="bg-white rounded-gov-card shadow-gov-card hover:shadow-gov-card-hover p-6 border border-gov-gray">
      <h3 className="font-heading font-bold text-gov-blue text-gov-xl mb-3">
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed">
        {description}
      </p>
      <button className="mt-4 bg-gov-blue text-white px-4 py-2 rounded-gov-button hover:bg-gov-dark-blue transition-colors">
        Learn More
      </button>
    </div>
  );
};
```

## Fallback Solutions (Default Tailwind Colors)

If you need fallback solutions using default Tailwind colors:

```jsx
// Instead of bg-gov-blue, use:
<div className="bg-blue-800">  // Dark blue
<div className="bg-blue-600">  // Medium blue
<div className="bg-blue-500">  // Standard blue

// Instead of bg-gov-light, use:
<div className="bg-blue-400">  // Light blue
<div className="bg-blue-300">  // Very light blue

// Instead of bg-gov-gray, use:
<div className="bg-gray-500">  // Medium gray
<div className="bg-gray-400">  // Light gray
```

## Server Restart Required

**YES** - You need to restart your development server after making these changes:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Important Notes

1. **Tailwind v4 Syntax**: Uses `@theme` instead of JavaScript config
2. **CSS Variables**: Custom colors are defined as CSS variables with `--color-` prefix
3. **@apply Directive**: Still works in v4 for component classes
4. **Linting Warnings**: The @apply and @theme warnings are normal in v4 and don't affect functionality

## Verification

After restarting your server, these classes should work:
- `bg-gov-blue`
- `bg-gov-light` 
- `bg-gov-gray`
- `text-gov-blue`
- `border-gov-blue`
- And all other custom utilities defined in your @theme block
