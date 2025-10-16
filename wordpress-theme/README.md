# Triocraft Media WordPress Theme

A luxury digital marketing agency WordPress theme with a black and gold design.

## Installation Instructions

### 1. Upload Theme Files
1. Download/copy the `wordpress-theme` folder
2. Rename it to `triocraft-media`
3. Upload to your WordPress installation at `/wp-content/themes/`
4. Or zip the folder and upload via WordPress Admin → Appearance → Themes → Add New → Upload Theme

### 2. Activate the Theme
1. Go to WordPress Admin → Appearance → Themes
2. Find "Triocraft Media" theme
3. Click "Activate"

### 3. Set Up Menus
1. Go to WordPress Admin → Appearance → Menus
2. Create a new menu called "Primary Menu"
3. Add pages/custom links with anchors:
   - Home (#home)
   - About Us (#about)
   - Services (#services)
   - Portfolio (#portfolio)
   - Blog (#blog)
   - Contact (#contact)
4. Assign to "Primary Menu" location
5. Create another menu called "Footer Menu" and assign to "Footer Menu" location

### 4. Configure Site Identity
1. Go to WordPress Admin → Appearance → Customize → Site Identity
2. Set Site Title: "Triocraft Media"
3. Set Tagline: "Bold Ideas. Smart Strategy. Real Results."
4. Upload Logo (optional)

### 5. Create Pages & Content

#### Create Custom Post Types Content:
The theme includes three custom post types:

**Services:**
1. Go to WordPress Admin → Services → Add New
2. Create service pages for each offering
3. Add featured image and content

**Portfolio:**
1. Go to WordPress Admin → Portfolio → Add New
2. Add your portfolio projects
3. Include featured images and project details

**Testimonials:**
1. Go to WordPress Admin → Testimonials → Add New
2. Add client testimonials
3. Include client photo as featured image

### 6. Configure Contact Form
The contact form sends emails to the WordPress admin email. To change:
1. Go to WordPress Admin → Settings → General
2. Update "Administration Email Address"

### 7. Install Required Plugins (Optional but Recommended)
- **Contact Form 7** - For advanced contact forms
- **Yoast SEO** - For SEO optimization
- **WP Rocket** - For caching and performance

## Theme Features

### Design
- Black and gold luxury theme
- Fully responsive design
- Smooth animations
- Mobile-friendly navigation

### Sections Included
- Hero section with animated background
- About Us section
- Services showcase
- Why Choose Us
- Portfolio grid
- Testimonials
- Blog section
- Contact form with info

### Custom Post Types
- **Services** - Showcase your offerings
- **Portfolio** - Display your work
- **Testimonials** - Client reviews

### Navigation
- Primary menu (header)
- Footer menu
- Mobile responsive menu

### Contact Form
- Built-in contact form with validation
- Email notifications
- Spam protection with WordPress nonces

## Customization

### Colors
Edit `style.css` CSS variables:
```css
:root {
  --luxury-black: #0a0a0a;
  --luxury-gold: #d4af37;
  --luxury-gold-light: #f4e5b8;
  --luxury-gold-dark: #b8941f;
}
```

### Adding Sections
Edit `index.php` to add/remove sections or rearrange them.

### Styling
- Main styles: `style.css`
- Component styles: Inline in template files
- JavaScript: `js/main.js`

## File Structure
```
wordpress-theme/
├── style.css           # Main stylesheet & theme info
├── functions.php       # Theme functions & features
├── header.php          # Header template
├── footer.php          # Footer template
├── index.php           # Main template
├── js/
│   └── main.js        # JavaScript functionality
└── README.md          # This file
```

## Support & Customization

For custom development or support:
- Email: info@triocraftmedia.com
- Phone: +1 (555) 123-4567

## Credits
- Design: Triocraft Media
- Fonts: Google Fonts (Poppins)
- Icons: Inline SVG

## License
This theme is licensed under the GNU General Public License v2 or later.

## Changelog

### Version 1.0.0
- Initial release
- Hero section with animations
- About, Services, Contact sections
- Custom post types for Services, Portfolio, Testimonials
- Responsive design
- Mobile menu
- Contact form functionality
