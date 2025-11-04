# Mohd Konain - Portfolio Website

A modern, responsive personal portfolio website built with React, TailwindCSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, minimal, and professional layout
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Interactive Components**: Engaging user interactions and hover effects
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Performance Optimized**: Fast loading and smooth scrolling

## 📋 Sections

- **Hero Section**: Introduction with call-to-action buttons
- **About Me**: Personal information, tech stack, and interests
- **Projects**: Showcase of key projects with filtering capabilities
- **Skills**: Interactive skill bars and circular progress indicators
- **Experience & Education**: Timeline-style professional journey
- **Contact**: Contact form and social media links
- **Footer**: Additional links and information

## 🛠️ Tech Stack

- **Frontend**: React 19, JavaScript ES6+
- **Styling**: TailwindCSS, Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: React Scripts
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mohdkonain/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## 📁 Project Structure

```
mohd-konain-portfolio/
├── public/
│   ├── index.html
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Projects.js
│   │   ├── Skills.js
│   │   ├── Experience.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Your primary colors
  },
  dark: {
    // Your dark mode colors
  }
}
```

### Content
Update the content in each component file to reflect your personal information:
- Personal details in `Hero.js` and `About.js`
- Projects in `Projects.js`
- Skills in `Skills.js`
- Experience in `Experience.js`
- Contact information in `Contact.js`

### Resume
Replace `public/resume.pdf` with your actual resume file.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🌙 Dark Mode

The website includes a dark/light mode toggle that:
- Remembers user preference in localStorage
- Respects system preference on first visit
- Smooth transitions between themes

## 📧 Contact Form

The contact form includes:
- Form validation
- Loading states
- Success/error messages
- Responsive design

Note: The form currently uses a mock submission. For production, integrate with a backend service or email service like EmailJS.

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Configure custom domain if needed

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically build and deploy

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
3. Deploy: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Contact

- **Email**: mohdkonain@example.com
- **LinkedIn**: [linkedin.com/in/mohdkonain](https://linkedin.com/in/mohdkonain)
- **GitHub**: [github.com/mohdkonain](https://github.com/mohdkonain)

---

Made with ❤️ and React by Mohd Konain
