# Youth Theatre Development Program Website

A modern, responsive website for the Youth Theatre Development Program - a government-recognized institution dedicated to promoting performing arts and cultural development among young people across India.

## 🎭 About

This website combines government-style trustworthiness with creative theatre engagement, showcasing:
- Theatre workshops and training programs
- Past projects and performances
- Government-certified courses
- Gallery of performances and events
- Contact and registration information

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Deployment**: Ready for production

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── WorkshopCard.tsx
│   ├── ProjectCard.tsx
│   ├── VideoEmbed.tsx
│   ├── MapEmbed.tsx
│   ├── ContactForm.tsx
│   ├── GovernmentNotice.tsx
│   └── TestimonialCard.tsx
├── pages/              # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Workshops.tsx
│   ├── WorkshopDetails.tsx
│   ├── Gallery.tsx
│   ├── Locations.tsx
│   ├── Courses.tsx
│   └── Contact.tsx
├── data/              # Sample data
│   ├── workshops.ts
│   ├── projects.ts
│   ├── cities.ts
│   ├── testimonials.ts
│   └── courses.ts
├── types/              # TypeScript interfaces
│   └── index.ts
├── assets/             # Static assets
│   └── images/
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd youth-theatre
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 Pages

### Home (/)
- Hero section with call-to-action buttons
- Government notice bar
- About section
- Past work showcase
- Upcoming workshops
- Video gallery
- Testimonials

### About (/about)
- Organization mission and vision
- Achievements and statistics
- Core values
- Leadership team
- Government recognition

### Projects (/projects)
- Filterable portfolio of theatre projects
- Project cards with images and descriptions
- Video integration
- Impact statistics

### Workshops (/workshops)
- Workshop listings with search and filters
- City-based filtering
- Workshop details pages with:
  - Full descriptions
  - Trainer information
  - Google Maps integration
  - Nearby facilities (hotels, cafes)
  - Transportation information

### Gallery (/gallery)
- YouTube video embeds
- Photo gallery
- Filterable content (videos/photos)
- Grid and list view options

### Locations (/locations)
- City information pages
- Workshop locations
- City-specific videos
- Expansion plans

### Courses (/courses)
- Government-certified programs
- Future course offerings
- Youth Theatre College information
- Admission process

### Contact (/contact)
- Contact form with validation
- Office information
- Regional offices
- FAQ section
- Social media links

## 🎨 Design Features

- **Government-style UI**: Clean, trustworthy, official appearance
- **Responsive Design**: Mobile-first approach
- **Color Scheme**: White, Light Blue (#3B82F6), Dark Blue (#1E40AF), Gray (#6B7280)
- **Typography**: Clean, readable fonts
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Semantic HTML and keyboard navigation

## 🔧 Configuration

### Tailwind CSS

The project uses Tailwind CSS with custom configuration in `tailwind.config.js`:

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'gov-blue': '#1E40AF',
        'gov-light-blue': '#3B82F6',
        'gov-gray': '#6B7280',
      },
      fontFamily: {
        'gov': ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### Data Management

All content data is stored in TypeScript files in the `src/data/` directory:
- `workshops.ts` - Workshop information
- `projects.ts` - Project portfolio
- `cities.ts` - Location data
- `testimonials.ts` - Participant testimonials
- `courses.ts` - Course information

## 🌐 External Integrations

- **YouTube**: Video embedding for performances
- **Google Maps**: Location and venue mapping
- **WhatsApp**: Direct messaging integration
- **Social Media**: Facebook, Twitter, YouTube, Instagram links

## 📱 Responsive Breakpoints

- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## 🔒 Government Compliance

- Ministry of Culture recognition
- Official certification information
- Privacy policy and terms of use
- Accessibility features
- Visitor counter and last updated information

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Environment Variables

Create a `.env.production` file for production environment variables.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For any questions or support:
- Email: info@youththeatre.org
- Phone: +91 98765 43210
- WhatsApp: +91 98765 43210

## 📄 License

This project is licensed under the MIT License.

---

**Note**: This is a demonstration website. All images, videos, and external links are placeholders and should be replaced with actual content.
