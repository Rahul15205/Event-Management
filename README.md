# Technical Event Management System

A comprehensive full-stack web application for managing technical events, products, and user interactions. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### User Roles & Capabilities

#### 👤 **User Portal**
- Browse and search products with advanced filtering
- Add products to shopping cart
- Place orders and track order status
- Request items not currently available
- View order history and manage profile

#### 🏪 **Vendor Portal**
- Manage product catalog (add, edit, delete products)
- View and process customer orders
- Update order status (pending → confirmed → shipped → delivered)
- Monitor sales statistics and revenue
- Track inventory levels

#### 👑 **Admin Portal**
- Manage all users (block/unblock, edit roles)
- Oversee vendor accounts and product listings
- Monitor system-wide order activity
- Handle item requests from users
- View comprehensive system analytics

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful component library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Event-Management/
├── backend/                 # Backend API server
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   └── RequestItem.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── vendors.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── request.js
│   ├── middleware/         # Custom middleware
│   │   └── auth.js
│   ├── server.js          # Express server setup
│   └── package.json
├── frontend/               # React frontend app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── auth/      # Authentication components
│   │   │   └── layout/    # Layout components
│   │   ├── pages/         # Page components
│   │   │   ├── user/      # User portal pages
│   │   │   ├── vendor/    # Vendor portal pages
│   │   │   └── admin/     # Admin portal pages
│   │   ├── context/       # React Context providers
│   │   ├── services/      # API service layer
│   │   └── lib/          # Utility functions
│   └── package.json
└── README.md
```

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ["admin", "vendor", "user"]),
  status: String (enum: ["active", "blocked"], default: "active"),
  createdAt: Date
}
```

### Product Model
```javascript
{
  vendorId: ObjectId (ref: User),
  name: String,
  description: String,
  category: String,
  price: Number,
  stock: Number,
  image: String,
  status: String (enum: ["available", "out of stock"]),
  createdAt: Date
}
```

### Cart Model
```javascript
{
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId (ref: Product),
    quantity: Number
  }],
  totalPrice: Number
}
```

### Order Model
```javascript
{
  userId: ObjectId (ref: User),
  vendorId: ObjectId (ref: User),
  products: [{
    productId: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: String (enum: ["pending", "confirmed", "shipped", "delivered"]),
  shippingAddress: Object,
  createdAt: Date
}
```

### Request Item Model
```javascript
{
  userId: ObjectId (ref: User),
  itemName: String,
  description: String,
  category: String,
  status: String (enum: ["requested", "in-progress", "fulfilled"]),
  adminNotes: String,
  createdAt: Date
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Event-Management
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Setup

1. **Backend Environment Variables**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/event_management
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

2. **Frontend Environment Variables**
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### Running the Application

1. **Start MongoDB**
   - Local: `mongod`
   - Or use MongoDB Atlas cloud database

2. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

4. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 🔐 Authentication & Authorization

### User Registration
- Users can register with email, password, and role selection
- Three roles available: User, Vendor, Admin
- Passwords are hashed using bcrypt

### Login Process
- JWT tokens issued upon successful login
- Tokens include user role information
- Automatic redirection based on user role

### Role-Based Access Control
- **Admin**: Full system access, can manage all users and data
- **Vendor**: Can manage products, view orders, update order status
- **User**: Can browse products, manage cart, place orders, request items

## 📡 API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### User Management Routes (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `PUT /api/users/:id/block` - Block/unblock user

### Product Routes
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (vendor/admin)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/categories` - Get all categories

### Cart Routes
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Order Routes
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status
- `GET /api/orders/admin/all` - Get all orders (admin)

### Request Item Routes
- `POST /api/request` - Create item request
- `GET /api/request` - Get user's requests
- `PUT /api/request/:id` - Update request
- `DELETE /api/request/:id` - Delete request
- `GET /api/request/admin/all` - Get all requests (admin)
- `PUT /api/request/admin/:id/status` - Update request status (admin)

### Vendor Routes
- `GET /api/vendors/products` - Get vendor's products
- `GET /api/vendors/orders` - Get vendor's orders
- `PUT /api/vendors/orders/:id/status` - Update order status
- `GET /api/vendors/dashboard` - Get vendor dashboard stats

## 🎨 UI Components

The application uses a modern, responsive design with:

- **Clean Dashboard Layouts** with sidebar navigation
- **Role-based Navigation Menus** for different user types
- **Responsive Grid Systems** for product listings and cards
- **Form Components** with validation and error handling
- **Loading States** and skeleton screens
- **Mobile-first Design** that works on all devices

## 🔒 Security Features

- **Password Hashing** with bcrypt
- **JWT Authentication** with expiration
- **Role-based Authorization** middleware
- **Input Validation** on all endpoints
- **CORS Configuration** for secure cross-origin requests
- **Protected Routes** on frontend and backend

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Set environment variables in your hosting platform
2. Ensure MongoDB connection string is correct
3. Deploy the backend code

### Frontend Deployment (Vercel/Netlify)
1. Update `VITE_API_URL` to point to your deployed backend
2. Build the frontend: `npm run build`
3. Deploy the `dist` folder

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed description
3. Include steps to reproduce any bugs
4. Provide environment details (OS, Node.js version, etc.)

## 🎯 Future Enhancements

- [ ] Real-time notifications using WebSockets
- [ ] Advanced search with filters and sorting
- [ ] Image upload functionality for products
- [ ] Email notifications for order updates
- [ ] Payment gateway integration
- [ ] Advanced analytics and reporting
- [ ] Mobile app using React Native
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Advanced inventory management

---

**Built with ❤️ using modern web technologies**
