# 🛍️ Full-Stack E-Commerce Application

A complete e-commerce web application with product management, shopping cart, user authentication, and order tracking system.

## ✨ Features

- **User Authentication** - Register/Login with JWT tokens
- **Product Catalog** - Browse products with search and categories
- **Shopping Cart** - Add/remove items, update quantities
- **Order Management** - Place orders and track status
- **Admin Dashboard** - Manage products and orders
- **Role-Based Access** - Separate user and admin permissions
- **Responsive Design** - Works on desktop and mobile

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- React Hot Toast for notifications

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🚀 Installation

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/ecommerce-app.git
cd ecommerce-app
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
cp .env.example .env  # Update with your values
npm run dev
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`

### 4. Environment Variables

Create a `.env` file in the backend directory:

\`\`\`env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key
PORT=5000
\`\`\`

## 📱 Usage

1. **Register** a new account at `/register`
2. **Login** at `/login`
3. **Browse products** and add to cart
4. **Checkout** to place orders
5. **Admin access**: Update user role in MongoDB to `admin`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (admin)

## 📁 Project Structure

\`\`\`
ecommerce-app/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
\`\`\`

## 🗄️ Database Schema

### User Model
- name, email, password, role (user/admin)

### Product Model
- name, description, price, stock, category, imageUrl

### Order Model
- user (reference), items array, totalAmount, status, shippingAddress

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Role-based authorization
- Input validation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name - [Your GitHub Profile]

## 🙏 Acknowledgments

- Unsplash for product images
- Tailwind CSS for styling
- React Hot Toast for notifications

## 📧 Contact

For any inquiries, please reach out to your-email@example.com
