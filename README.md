# Style Stock - Men's Dress E-Commerce Website

A modern, responsive e-commerce website for men's formal wear featuring elegant design and smooth user experience.

## Features

- 🏠 **Home Page** - Beautiful hero section with featured categories and products
- 📦 **Product Catalog** - Comprehensive product listing with filters and sorting
- 🔍 **Product Details** - Detailed product pages with image gallery and specifications
- 🛒 **Shopping Cart** - Full cart functionality with item management
- 💳 **Checkout** - Complete checkout process with form validation
- 📱 **Responsive Design** - Mobile-friendly layout that works on all devices
- 🎨 **Modern UI** - Clean, elegant design with smooth animations

## File Structure

```
style stock/
├── index.html          # Home page
├── products.html       # Product catalog page
├── product-detail.html # Individual product page
├── cart.html          # Shopping cart page
├── checkout.html      # Checkout page
├── styles.css         # Main stylesheet
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## Getting Started

1. Open `index.html` in a web browser to view the home page
2. Navigate through the website using the navigation menu
3. Browse products, add items to cart, and complete checkout

## Pages

### Home Page (`index.html`)
- Hero section with call-to-action
- Featured categories (Suits, Dress Shirts, Tuxedos, Blazers)
- Featured product showcase
- About section

### Products Page (`products.html`)
- Product grid layout
- Filter by category, price range, and size
- Sort by price or name
- Click any product to view details

### Product Detail Page (`product-detail.html`)
- Large product images with thumbnail gallery
- Size selection
- Quantity selector
- Add to cart functionality
- Product specifications and reviews tabs

### Shopping Cart (`cart.html`)
- View all cart items
- Update quantities
- Remove items
- Order summary with calculations

### Checkout (`checkout.html`)
- Shipping information form
- Payment information form
- Order summary
- Form validation

## Features Overview

### Cart Management
- Items are stored in browser localStorage
- Cart count updates across all pages
- Quantity adjustments
- Item removal
- Automatic price calculations

### Product Filtering
- Filter by category (Suits, Shirts, Tuxedos, Blazers)
- Filter by price range
- Filter by size
- Sort by price or name

### Responsive Design
- Mobile-first approach
- Adapts to tablets and desktops
- Touch-friendly interface
- Optimized for all screen sizes

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **LocalStorage** - Cart persistence
- **Google Fonts** - Typography (Inter & Playfair Display)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding Products
Edit the `products` array in `script.js` to add new products:

```javascript
{
    id: 9,
    name: "Product Name",
    category: "suit", // suit, shirt, tuxedo, blazer
    price: 499.99,
    originalPrice: 699.99, // optional
    images: ["image-url-1", "image-url-2"],
    description: "Product description",
    details: "Detailed product information",
    material: "Fabric type",
    care: "Care instructions",
    origin: "Country of origin",
    color: "Color name",
    sizes: ["S", "M", "L", "XL"],
    featured: true // Show on homepage
}
```

### Styling
Modify CSS variables in `styles.css` to change colors and design:

```css
:root {
    --primary-color: #1a1a1a;
    --secondary-color: #d4af37;
    --accent-color: #2c3e50;
    /* ... more variables */
}
```

## Notes

- Product images use placeholder URLs. Replace with your actual product images
- The checkout process shows a success modal but doesn't process actual payments
- Cart data is stored locally in the browser
- All prices are in USD

## License

This project is open source and available for personal or commercial use.
