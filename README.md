#  Christmas Website Project

A festive and interactive Christmas-themed website featuring a letter to Santa form, countdown timer, and top Christmas songs showcase.

** Live Demo:** [https://brandybrandt.github.io/christmas-website/](https://brandybrandt.github.io/christmas-website/)

##  Project Overview

This project was created as a university assignment focused on HTML5, CSS3, and JavaScript fundamentals. It demonstrates responsive design, form validation, DOM manipulation, and interactive user interfaces.

##  Features

- **Sticky Countdown Banner**: Real-time countdown to Christmas Day (December 24th)
- **Responsive Navigation**: Mobile-friendly hamburger menu
- **Christmas Songs Showcase**: Interactive cards with blur effects on hover
- **Letter to Santa Form**: 
  - Multi-step form with section navigation
  - Real-time client-side validation
  - Dynamic present selection with radio buttons
  - Custom error messages
- **Modern Design**: Christmas-themed styling with custom fonts and smooth animations
- **Footer Section**: Contact information with semantic HTML5 markup

##  Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: 
  - Flexbox layout
  - CSS Grid
  - Custom animations and transitions
  - Filter effects (blur)
  - Sticky positioning
  - Media queries for responsive design
- **JavaScript (Vanilla)**:
  - DOM manipulation
  - Form validation
  - Date calculations
  - Event handling
  - Dynamic content updates

##  Project Structure

```
xmas-clean/
 index.html              # Main page with songs and countdown
 form.html               # Letter to Santa form
 stars.png               # Header background decoration
 assets/                 # Images and media
    all-i-want.png
    its-the-most.png
    last-christmas.png
    town.png
 css/
    style.css          # Main page styles
    form.css           # Form page styles
 js/
     script.js          # Main page functionality
     form.js            # Form validation and logic
```

##  Getting Started

1. Clone the repository:
```bash
git clone https://github.com/BrandyBrandt/christmas-website.git
```

2. Open `index.html` in your web browser

No build process or dependencies required - just open and enjoy!

##  Key Implementation Details

### Countdown Timer
- Calculates days remaining until December 24, 2025
- Uses JavaScript Date API for accurate calculations
- Converts milliseconds to days: `ms / (1000 * 60 * 60 * 24)`
- Updates dynamically on page load

### Sticky Banner
- Uses `position: sticky` to create a banner that sticks to the top
- Activates after scrolling past the header
- Maintains visibility across the entire viewport

### Form Validation
- Real-time input validation with custom error messages
- Name validation (minimum 2 characters)
- Age validation (1-120 years)
- City validation (minimum 2 characters)
- Section-based navigation between form steps
- Prevents submission with invalid data

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly navigation
- Flexible layouts using relative units

### Blur Effect
- Song cards have blur filter applied by default
- Blur removes on hover using `:hover` pseudo-class
- Smooth transition for better UX

##  Screenshots

![Homepage with Christmas songs](assets/town.png)

##  Author

**Aleksander Brandt**

##  License

This project was created for educational purposes as part of university coursework.

##  Academic Context

This project fulfills the requirements for the HTML/CSS/JavaScript laboratory assignment, demonstrating:
- Proper HTML5 structure and semantics (doctype, lang attribute, semantic tags)
- CSS best practices (no inline styles, relative units, external stylesheets)
- JavaScript DOM manipulation and event handling
- Form validation and user interaction
- Responsive design principles
- Use of CSS filters and animations
- Sticky positioning implementation

##  Features Implemented from Lab Requirements

-  HTML5 semantic structure
-  Mountains of Christmas font family
-  Stars background image in header
-  Sticky banner with countdown
-  JavaScript date calculations
-  Blur effect on song cards
-  Footer with semantic `<address>` tag
-  Multi-step form with validation
-  Responsive design throughout

---

Made with  and  during the Christmas season
