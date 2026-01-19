# ShopHub - E-Commerce JavaScript Case Study

A fully functional e-commerce web application built with **HTML**, **Bootstrap 5**, and **Vanilla JavaScript**. This project demonstrates all essential e-commerce features including product browsing, cart management, checkout, and user authentication - all without a backend!

## 🌟 Features

### i) Home Module
- **Navigation Bar**: Logo, Home, Products, Cart, and Login buttons
- **Banner Section**: Eye-catching hero image with call-to-action
- **Featured Products**: Display of 4 featured products in card layout
- **Category Buttons**: Quick filter buttons for different product categories

### ii) Product Listing Module
- **Product Cards**: Grid layout with product image, name, price, and category
- **Add to Cart**: One-click add to cart functionality
- **Responsive Grid**: Adapts to different screen sizes

### iii) Product Search and Filter Module
- **Search Box**: Real-time search by product name or description
- **Category Filter**: Dropdown to filter products by category
- **Price Filter**: Filter products by price ranges
- **Reset Filters**: One-click reset to clear all filters

### iv) Cart Module
- **Cart Items List**: All added products with images and details
- **Quantity Controls**: Increase/decrease buttons and manual input
- **Remove Items**: Delete products from cart
- **Cart Summary**: Subtotal, tax (10%), and total amount calculation
- **Cart Badge**: Live count of items in cart on navbar

### v) Checkout Module
- **Delivery Form**: Complete user details form
  - Full Name, Email, Phone Number
  - Street Address, City, State, ZIP Code
- **Form Validation**: Client-side validation for all fields
- **Order Summary**: Review items and total before placing order
- **Order Confirmation**: Success modal with order details
- **Authentication Check**: Requires login before checkout

### vi) Login/Signup Module
- **Login Form**: Email and password authentication
- **Signup Form**: New user registration with validation
- **Password Confirmation**: Ensure passwords match
- **Session Management**: Persistent login using localStorage
- **User Greeting**: Display user name in navbar when logged in

### vii) Responsive UI
- **Mobile-First Design**: Optimized for all device sizes
- **Bootstrap Grid**: Responsive layout system
- **Touch-Friendly**: Large buttons and controls for mobile devices
- **Adaptive Navigation**: Collapsible navbar for mobile screens

## 🚀 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styles with animations
- **Bootstrap 5.3.2**: Responsive framework
- **Bootstrap Icons**: Icon library
- **Vanilla JavaScript**: No frameworks or libraries
- **localStorage**: Data persistence (no backend required)

## 📁 Project Structure

```
ecommerce-case-study/
│
├── index.html              # Main HTML file
│
├── css/
│   └── style.css          # Custom styles
│
├── js/
│   ├── data.js            # Product data (20 products)
│   ├── app.js             # Main application logic
│   ├── home.js            # Home module
│   ├── products.js        # Product listing & filters
│   ├── cart.js            # Cart management
│   ├── checkout.js        # Checkout process
│   └── auth.js            # Authentication
│
└── README.md              # Documentation
```

## 🎯 How to Run

1. **Download/Clone** the project folder
2. **Open** `index.html` in a modern web browser
3. **Start Shopping!** No server or installation required

### Alternative: Use Live Server (VS Code)
```bash
# If using VS Code with Live Server extension
Right-click on index.html → Open with Live Server
```

## 📱 Usage Guide

### Testing the Application

1. **Browse Products**
   - Click on category buttons on the home page
   - Navigate to "Products" to see all items
   - Use search and filters to find specific products

2. **Shopping Flow**
   - Add products to cart
   - View cart and adjust quantities
   - Click "Proceed to Checkout"

3. **User Authentication**
   - Create a new account (Signup)
   - Login with credentials
   - User session persists across page refreshes

4. **Complete Purchase**
   - Fill in delivery details
   - Review order summary
   - Click "Place Order"
   - View confirmation modal

## 💾 Data Persistence

All data is stored in browser's **localStorage**:
- `shophub_cart` - Shopping cart items
- `shophub_user` - Current logged-in user
- `shophub_users` - All registered users
- `shophub_orders` - Order history

**Note**: Data will be cleared if you clear browser cache/localStorage.

## 🎨 Key Features Implemented

✅ Single Page Application (SPA) navigation  
✅ Real-time cart updates with badge counter  
✅ Dynamic product filtering and search  
✅ Form validation (email, phone, password)  
✅ Tax calculation (10%)  
✅ Order confirmation system  
✅ User session management  
✅ Responsive design for all devices  
✅ Smooth animations and transitions  
✅ Toast notifications for user feedback  

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📸 Screenshots

The application includes:
- Modern UI with card-based design
- Smooth hover effects on products
- Interactive cart with quantity controls
- Professional checkout form
- Clean login/signup interface

## 🔧 Customization

### Adding More Products
Edit `js/data.js` and add new product objects:
```javascript
{
  id: 21,
  name: "Product Name",
  price: 99.99,
  category: "Category",
  image: "image-url",
  description: "Description"
}
```

### Changing Styles
Modify `css/style.css` to update colors, fonts, and layouts.

### Adjusting Tax Rate
Edit the tax calculation in `js/cart.js` and `js/checkout.js`:
```javascript
const tax = subtotal * 0.1; // Change 0.1 to your preferred rate
```

## 📝 Notes

- This is a **frontend-only** demonstration
- No actual payment processing
- User passwords are stored in plain text (for demo only - not production-ready)
- Images are loaded from Unsplash via CDN

## 🎓 Learning Objectives Met

This case study demonstrates:
- DOM manipulation with vanilla JavaScript
- Event handling and delegation
- LocalStorage API usage
- Form validation
- Responsive web design
- Single Page Application architecture
- State management without frameworks
- Bootstrap integration
- Modern ES6+ JavaScript features

## 👨‍💻 Author

Created as a JavaScript case study project demonstrating e-commerce functionality.

## 📄 License

Free to use for educational purposes.

---

**Built with ❤️ using HTML, Bootstrap & JavaScript**
