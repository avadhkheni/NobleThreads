# ShopHub - Premium E-Commerce Platform

A beautiful, modern e-commerce website built with React + Vite, featuring a comprehensive user registration and authentication system.

## 🌟 Features

### ✅ User Registration

- **Full Name** - User's complete name
- **Email Address** - Unique email for account creation
- **Password** - Secure password with strength validation
- **Confirm Password** - Password confirmation with matching validation
- **Mobile Number** - 10-digit mobile number validation
- **Terms & Conditions** - Checkbox agreement for T&C and Privacy Policy

### 🔐 Authentication System

- Email + Password based authentication
- Secure login with "Remember Me" option
- Password visibility toggle
- Form validation with real-time error messages
- Forgot password link (ready for implementation)

### 👤 User Profile Management

- View and edit personal information
- Update full name, email, and mobile number
- Manage address information:
  - Street Address
  - City
  - State
  - ZIP Code
  - Country
- Save changes with validation
- Logout functionality

### 🎨 Design Features

- **Premium Aesthetics** - Modern, vibrant design with glassmorphism effects
- **Animated Backgrounds** - Floating gradient orbs for visual appeal
- **Smooth Transitions** - Micro-animations throughout the interface
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Dark Mode Support** - Automatic dark mode based on system preferences
- **Custom Typography** - Google Fonts (Inter & Playfair Display)
- **Color System** - Carefully curated HSL-based color palette

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd Random-User
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to:

```
http://localhost:5174/
```

## 📁 Project Structure

```
Random-User/
├── src/
│   ├── components/
│   │   ├── Register.jsx          # Registration component
│   │   ├── Register.css          # Registration styles
│   │   ├── Login.jsx             # Login component
│   │   ├── Login.css             # Login styles
│   │   ├── Profile.jsx           # Profile management component
│   │   └── Profile.css           # Profile styles
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # App styles
│   ├── index.css                 # Global styles & design system
│   └── main.jsx                  # Application entry point
├── index.html                    # HTML template with SEO
├── package.json                  # Dependencies
└── vite.config.js               # Vite configuration
```

## 🎯 User Flow

### Registration Flow

1. User lands on registration page
2. Fills out all required fields:
   - Full Name (min 2 characters)
   - Email (valid email format)
   - Password (min 8 chars, must contain uppercase, lowercase, and number)
   - Confirm Password (must match password)
   - Mobile Number (10 digits)
   - Agree to Terms & Conditions
3. Form validates all inputs
4. Account is created
5. User is automatically logged in
6. Redirected to profile page

### Login Flow

1. User enters email and password
2. Optional: Check "Remember Me"
3. Form validates credentials
4. User is logged in
5. Redirected to profile page

### Profile Management

1. User views their profile information
2. Click "Edit Profile" to enable editing
3. Update any field (name, email, mobile, address)
4. Click "Save Changes" to update
5. Or "Cancel" to discard changes
6. Success message confirms update

## 🎨 Design System

### Color Palette

- **Primary**: Purple gradient (#7c3aed - #6d28d9)
- **Accent**: Pink (#f43f5e)
- **Success**: Green (#22c55e)
- **Error**: Red (#ef4444)
- **Neutral**: Gray scale (50-900)

### Typography

- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (content)

### Components

- **Buttons**: Primary, Secondary, Outline variants
- **Forms**: Input fields, checkboxes, validation
- **Cards**: Glassmorphism effect with shadows
- **Animations**: Fade in, slide in, floating orbs

## 🔒 Security Features

### Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

### Validation

- Real-time form validation
- Email format checking
- Mobile number format (10 digits)
- Password strength checking
- Password confirmation matching

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:

- **Desktop** (1280px+)
- **Tablet** (768px - 1279px)
- **Mobile** (320px - 767px)

## 🌙 Dark Mode

Automatic dark mode support based on system preferences using CSS media queries.

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **LocalStorage** - Client-side data persistence
- **Google Fonts** - Typography

## 📝 Form Validation Rules

### Full Name

- Required field
- Minimum 2 characters

### Email

- Required field
- Valid email format (regex validation)

### Password

- Required field
- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number

### Mobile Number

- Required field
- Exactly 10 digits
- Numbers only

### Terms & Conditions

- Must be checked to proceed

## 🎯 Future Enhancements

- [ ] Product catalog with search and filters
- [ ] Shopping cart functionality
- [ ] Checkout process with address collection
- [ ] Payment integration
- [ ] Order history
- [ ] Wishlist
- [ ] Product reviews and ratings
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Social media login (Google, Facebook)
- [ ] Multi-language support
- [ ] Admin dashboard

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Use functional components with hooks
- Follow React best practices
- Maintain consistent naming conventions
- Keep components focused and reusable
- Use CSS custom properties for theming

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using React + Vite**
