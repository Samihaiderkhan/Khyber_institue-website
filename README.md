# KCVCC - Khyber Computer & Vocational College Website

A modern, responsive, and animated website for Khyber Computer & Vocational College, featuring an Instagram-inspired design with smooth animations and dark mode support.

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Functionalities](#functionalities)
- [How It Works](#how-it-works)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Customization](#customization)

## ✨ Features

### Design & UI
- **Modern Instagram-Style Design**: Beautiful gradient backgrounds, glassmorphism effects, and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices (desktop, tablet, mobile)
- **Dark Mode**: Toggle between light and dark themes with persistent storage
- **Rounded Sections**: Modern rounded corners for all sections with proper spacing
- **Animated Hero Section**: Gradient background with floating animations and coding image

### Animations & Interactions
- **Smooth Scroll Animations**: Sections fade in as you scroll down
- **Typing Animation**: Animated quote text with typing effect
- **Hover Effects**: Interactive cards with hover animations
- **Button Animations**: Ripple effects and smooth transitions on buttons
- **Floating Elements**: Subtle floating animations on various elements

### Forms
- **Enrollment Form**: Complete form for student enrollment with validation
- **Contact Form**: Contact form with message sending functionality
- **Form Validation**: Real-time validation with error messages
- **Success Messages**: Beautiful success messages after form submission

## 🛠 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with variables, animations, and responsive design
- **JavaScript (Vanilla)**: For interactivity and form handling
- **Google Fonts**: Poppins and Cinzel fonts
- **Font Awesome**: Icons library
- **CSS Variables**: For theming and easy customization
- **CSS Grid & Flexbox**: For responsive layouts

## 📁 Project Structure

```
dit/
├── index.html          # Main HTML file
├── style.css           # All CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Functionalities

### 1. **Navigation**
- Sticky header with smooth scrolling
- Mobile-responsive hamburger menu
- Active link highlighting
- Smooth scroll to sections

### 2. **Hero Section**
- Eye-catching gradient background
- Animated coding/education image
- Call-to-action buttons
- Floating text animations

### 3. **About Section**
- College information
- Accreditations display
- **"Why Choose Us"** section with 6 key features:
  - 25+ Years of Excellence
  - Industry-Experienced Faculty
  - Hands-On Training
  - 98% Job Placement Rate
  - Government Accredited
  - Student Success Focus

### 4. **Principal's Message**
- Principal information display
- Animated quote with typing effect
- Beautiful gradient background

### 5. **Courses Section**
- Grid layout for courses
- Course cards with hover effects
- Information about:
  - Diploma in Information Technology (DIT)
  - Diploma in Electrical Technology (DET)
  - Computer Science (BAE)
  - Short Courses

### 6. **Testimonials**
- Student testimonials display
- Card-based layout
- Smooth animations on scroll

### 7. **Enrollment Form**
- Complete enrollment form with:
  - Full Name input
  - Email input
  - Phone Number input
  - Course selection dropdown
- Form validation
- Success message display
- Form reset after submission

### 8. **Contact Section**
- Contact information cards (Address, Phone, Email)
- **Contact Form** with:
  - Name input
  - Email input
  - Subject input
  - Message textarea
- Form validation and submission
- Success/error messages

### 9. **Dark Mode Toggle**
- Floating button (bottom-right)
- Smooth theme transition
- Persistent theme preference (localStorage)
- Icon changes (moon/sun)

### 10. **Responsive Design**
- Mobile-first approach
- Breakpoints at 768px and 480px
- Mobile navigation menu
- Optimized layouts for all screen sizes

## 🔧 How It Works

### CSS Architecture

1. **CSS Variables**: 
   - Color scheme defined in `:root`
   - Dark mode variables in `body.dark-mode`
   - Easy theming and customization

2. **Animations**:
   - `@keyframes` for various animations (fadeIn, fadeInUp, float, typing, etc.)
   - Smooth transitions on interactive elements
   - Scroll-triggered animations

3. **Responsive Design**:
   - Media queries for different screen sizes
   - Flexible grid and flexbox layouts
   - Mobile-optimized navigation

### JavaScript Functionality

1. **Dark Mode Toggle**:
   ```javascript
   - Detects theme preference
   - Toggles body class
   - Saves preference to localStorage
   - Updates button icon
   ```

2. **Mobile Navigation**:
   ```javascript
   - Hamburger menu toggle
   - Slide-in navigation on mobile
   - Auto-close on link click
   ```

3. **Scroll Animations**:
   ```javascript
   - Intersection Observer API
   - Fades in sections as they enter viewport
   - Staggered animations for better UX
   ```

4. **Form Handling**:
   ```javascript
   - Form validation
   - Prevents default submission
   - Displays success/error messages
   - Resets form after submission
   ```

5. **Smooth Scrolling**:
   - CSS `scroll-behavior: smooth`
   - Anchor links scroll smoothly to sections

## 📖 Setup Instructions

1. **Clone or Download** the project files

2. **Open the project**:
   - Simply open `index.html` in a web browser
   - No build process or server required

3. **For Development**:
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Access at `http://localhost:8000`

## 💻 Usage

### Viewing the Website
1. Open `index.html` in any modern web browser
2. Navigate through sections using the navigation menu
3. Try the dark mode toggle button (bottom-right)
4. Fill out the enrollment or contact forms
5. Test on different screen sizes

### Customizing

#### Colors
Edit CSS variables in `style.css`:
```css
:root {
  --gradient-1: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-2: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  /* ... more variables */
}
```

#### Fonts
- Logo uses **Cinzel** font (similar to Mefista)
- Body text uses **Poppins** font
- Change fonts in `style.css` imports and font-family declarations

#### Content
- Edit `index.html` to change text content
- Update college information, addresses, phone numbers
- Modify course offerings

#### Animations
- Adjust animation durations in CSS
- Modify keyframe animations
- Change transition timings

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: Purple to violet (#667eea → #764ba2)
- **Secondary Gradient**: Pink to red (#f093fb → #f5576c)
- **Light Mode**: White backgrounds, dark text
- **Dark Mode**: Dark backgrounds, light text

### Typography
- **Logo**: Cinzel (Serif, elegant)
- **Headings**: Poppins (Sans-serif, bold)
- **Body**: Poppins (Sans-serif, regular)

### Components
- **Cards**: Rounded corners, shadows, hover effects
- **Buttons**: Gradient backgrounds, ripple effects
- **Forms**: Modern inputs with focus states
- **Sections**: Rounded with proper spacing

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔄 Future Enhancements

Potential improvements:
- Backend integration for form submissions
- Database for storing enrollments
- Admin panel for content management
- Multi-language support
- Blog section
- Student portal
- Online application system

## 📝 Notes

- Forms currently display success messages but don't actually send emails
- To make forms functional, integrate with a backend service
- All animations use CSS for better performance
- Dark mode preference is saved in browser's localStorage

## 👨‍💻 Development

### Code Structure
- **HTML**: Semantic structure with accessibility in mind
- **CSS**: Modular CSS with variables for easy theming
- **JavaScript**: Vanilla JS with no dependencies
- **Icons**: Font Awesome (CDN)

### Performance
- Optimized animations using CSS transforms
- Lazy loading for images
- Minimal JavaScript for fast loading
- Efficient CSS selectors

## 📄 License

This project is created for KCVCC (Khyber Computer & Vocational College).

## 🆘 Support

For issues or questions:
- Check the code comments in `style.css` and `script.js`
- Review the HTML structure in `index.html`
- Ensure all files are in the same directory

---

**Built with ❤️ for KCVCC - Empowering Education Since 1996**


#   K h y b e r _ i n s t i t u e - w e b s i t e  
 