# 🎸 MusicHub - Music Instruments Store A full-stack web application for browsing and purchasing musical instruments. Built with React, Node.js, Express, and MongoDB. --- ## 🌟 Features ### For All Users - Browse a catalog of 20+ musical instruments - Search products by name, brand, or category - Filter products by category, price range, and availability - Switch between grid and table view - View detailed product information - Read customer reviews and ratings ### For Registered Users - Create a personal account - Add products to favorites - Manage shopping cart - Write product reviews - Edit personal profile - Auto logout of inactivity ### For Administrators - Full product management (Create, Read, Update, Delete) - User management (promote/demote admin, delete users) - View most popular products by favorites count - Access admin dashboard --- ## 🛠️ Tech Stack ### Frontend - **React 18** - UI library - **React Router DOM** - Client-side routing - **Axios** - HTTP requests - **React Icons** - Icon library - **Context API** - State management - **CSS** - Styling with responsive design ### Backend - **Node.js** - Runtime environment - **Express.js** - Web framework - **MongoDB** - Database - **Mongoose** - MongoDB ODM - **JWT** - Authentication - **Bcrypt** - Password hashing - **Joi** - Server-side validation - **Morgan** - HTTP logger - \*\*Express Rate

musichub/
├── client/ # React Frontend
│ ├── public/
│ │ └── index.html
│ ├── src/
│ │ ├── components/ # Reusable components
│ │ │ ├── Navbar.js
│ │ │ ├── Footer.js
│ │ │ ├── ProductCard.js
│ │ │ ├── ProductForm.js
│ │ │ ├── ProductTable.js
│ │ │ ├── Filters.js
│ │ │ ├── Pagination.js
│ │ │ ├── Reviews.js
│ │ │ └── ViewToggle.js
│ │ ├── pages/ # Page components
│ │ │ ├── Home.js
│ │ │ ├── Products.js
│ │ │ ├── ProductDetails.js
│ │ │ ├── Login.js
│ │ │ ├── SignUp.js
│ │ │ ├── Favorites.js
│ │ │ ├── Cart.js
│ │ │ ├── Profile.js
│ │ │ ├── About.js
│ │ │ ├── AdminPanel.js
│ │ │ ├── AdminUsers.js
│ │ │ ├── AdminPopular.js
│ │ │ └── NotFound.js
│ │ ├── services/ # API services
│ │ │ ├── api.js
│ │ │ ├── authService.js
│ │ │ ├── productService.js
│ │ │ ├── userService.js
│ │ │ ├── cartService.js
│ │ │ └── reviewService.js
│ │ ├── context/ # React Context
│ │ │ ├── AuthContext.js
│ │ │ └── CartContext.js
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
├── server/ # Node.js Backend
│ ├── config/
│ │ └── db.js # MongoDB connection
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── productController.js
│ │ ├── cartController.js
│ │ └── reviewController.js
│ ├── middleware/
│ │ ├── auth.js # JWT verification
│ │ ├── admin.js # Admin authorization
│ │ └── validation.js # Joi validation
│ ├── models/
│ │ ├── User.js
│ │ └── Product.js
│ ├── routes/
│ │ ├── auth.js
│ │ ├── products.js
│ │ ├── users.js
│ │ ├── cart.js
│ │ ├── reviews.js
│ │ └── admin.js
│ ├── utils/
│ │ ├── seedDatabase.js # Database seeder
│ │ └── seedProducts.js # Sample products data
│ ├── server.js # Entry point
│ ├── .env # Environment variables
│ └── package.json
│
└── README.md

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the repository

```bash
git clone
cd musichub

2. Setup Backend
cd server
npm install

Create .env file in the server folder:
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/musichub
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=24h

3. Seed the database with sample products
npm run seed

4. Start the backend server
npm run dev
Backend runs on http://localhost:5000

5. Setup Frontend
cd ../client
npm install
npm start
Frontend runs on http://localhost:3000

🔐 Authentication
Password Requirements
Passwords must contain:
At least 8 characters
At least 1 uppercase letter
At least 1 lowercase letter
At least 4 numbers
At least 1 special character (!@#$%^&*-_)
User Roles
Role
Permissions
Guest
Browse products, view details
User
+ Favorites, Cart, Reviews, Profile
Admin
+ Create, Edit, Delete products, Manage users
Creating an Admin User
Register a new account through the signup page
Open MongoDB Compass
Navigate to musichub database → users collection
Find your user and change isAdmin: false to isAdmin: true
Login again to access the Admin Panel
🌐 API Endpoints
Authentication
Method
Endpoint
Description
Access
POST
/api/auth/register
Register new user
Public
POST
/api/auth/login
Login user
Public
Products
Method
Endpoint
Description
Access
GET
/api/products
Get all products (with filters)
Public
GET
/api/products/:id
Get single product
Public
GET
/api/products/categories
Get all categories
Public
POST
/api/products
Create product
Admin
PUT
/api/products/:id
Update product
Admin
DELETE
/api/products/:id
Delete product
Admin
Users
Method
Endpoint
Description
Access
GET
/api/users/profile
Get user profile
Private
PUT
/api/users/profile
Update profile
Private
GET
/api/users/favorites
Get favorites
Private
POST
/api/users/favorites/:id
Add to favorites
Private
DELETE
/api/users/favorites/:id
Remove from favorites
Private
Cart
Method
Endpoint
Description
Access
GET
/api/cart
Get cart
Private
POST
/api/cart
Add to cart
Private
PUT
/api/cart/:productId
Update quantity
Private
DELETE
/api/cart/:productId
Remove from cart
Private
DELETE
/api/cart
Clear cart
Private
Reviews
Method
Endpoint
Description
Access
GET
/api/reviews/:productId
Get product reviews
Public
POST
/api/reviews/:productId
Add review
Private
DELETE
/api/reviews/:productId/:reviewId
Delete review
Private
Admin
Method
Endpoint
Description
Access
GET
/api/admin/users
Get all users
Admin
PUT
/api/admin/users/:id/toggle-admin
Toggle admin status
Admin
DELETE
/api/admin/users/:id
Delete user
Admin
GET
/api/admin/popular-products
Get popular products
Admin
📱 Pages
Page
Route
Description
Home
/
Landing page with featured products
Products
/products
Full catalog with search, filters, pagination
Product Details
/products/:id
Detailed product info and reviews
Login
/login
User login
Sign Up
/signup
User registration
Favorites
/favorites
Saved products
Cart
/cart
Shopping cart
Profile
/profile
User profile management
About
/about
About MusicHub
Admin Panel
/admin
Product management
Admin Users
/admin/users
User management
Admin Popular
/admin/popular
Popular products stats
Not Found
*
404 page
🔒 Security Features
JWT authentication with expiry
Password hashing with bcrypt
Server-side validation with Joi
Rate limiting (1000 requests per 24 hours)
Stricter rate limiting for auth routes (20 per hour)
Auto logout after 4 hours of inactivity
Admin-only routes protected on both frontend and backend
📞 Contact
Email: info@musichub.com
Phone: +972 54 786 9653
Address: Abarbanel 4, Rishon LeZion, Israel
👨‍💻 Author
Created Leonid Rubinshteyn.
📄 License
This project was created Leonid Rubinshteyn.

```
