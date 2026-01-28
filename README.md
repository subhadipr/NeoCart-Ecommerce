🛒 NeoCart – Full Stack E-Commerce Website

NeoCart is a full-stack e-commerce web application built using HTML, CSS, JavaScript, Node.js, Express, and MongoDB.
The project supports User, Admin, and Super Admin roles, secure authentication with OTP verification, and a complete product–order management system.

🚀 Features
👤 User Features

User registration with OTP verification

Secure login using JWT

View products

Add products to cart

Place orders

View order history

Profile management

🛠️ Admin Features

Admin login (employee-based)

Add new products

Upload product images

Update product price & details

View customer orders

Update order status (Pending → Shipped → Delivered)

👑 Super Admin Features

Super Admin login (owner access)

Create admin employees

Activate / deactivate admin accounts

Control admin access without deleting data

🔐 Authentication & Security

JWT based authentication

Role-based access control (User / Admin / Super Admin)

OTP verification during user registration

Secure password handling

Protected backend routes using middleware

🧱 Tech Stack
Frontend

HTML5

CSS3 (Animated UI, Responsive design)

JavaScript (Vanilla JS)

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT (JSON Web Token)

📁 Project Folder Structure

NeoCart-Ecommerce/
│
├── frontend/
│   ├── css/
│   │   ├── style.css
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   └── responsive.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── home.js
│   │   ├── user.js
│   │   ├── admin.js
│   │   └── superAdmin.js
│   │
│   └── pages/
│       ├── auth/
│       ├── user/
│       ├── admin/
│       └── super-admin/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── uploads/
│   ├── server.js
│   └── app.js
│
├── .gitignore
├── package.json
└── README.md


🔄 Application Flow
User Flow

User registers

OTP generated & verified

Login

Browse products

Add to cart

Place order

Track orders

Admin Flow

Super Admin creates employee

Admin logs in using employee credentials

Admin adds products

Admin manages orders

Super Admin Flow

Super Admin logs in

Manages admin employees

Activates / deactivates admin accounts

🧪 Temporary OTP Mode

For development/testing:

OTP is printed in the terminal instead of email

Useful when SMTP is not configured

📌 Highlights

Clean separation of frontend & backend

Page-specific JavaScript (no JS conflicts)

Industry-level folder structure

Beginner-friendly & interview-ready

Scalable architecture

👨‍💻 Author

Subhadip Roy
B.Tech in Computer Science & Engineering
Full Stack Developer 

📜 License

This project is for educational purposes only.