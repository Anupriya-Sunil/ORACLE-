# ORACLE – Inventory Management System

A web-based Inventory Management System designed to simplify shop operations, manage products, monitor stock, and handle customer bookings.

## About the Project

ORACLE is a Cloud-Based Inventory and Business Forecasting System developed to help businesses manage their inventory efficiently. It provides separate interfaces for administrators, shop managers, and customers.

The system helps manage products, categories, brands, shops, stock, customer details, complaints, and bookings through a centralized platform.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Material UI
- Axios
- React Router
- Framer Motion

### Backend
- Python
- Django
- Django REST Framework (verify whether used)
  
### Database
- SQLite

## Main Features

### Admin
- Manage districts and places
- Manage categories and subcategories
- Manage brands and products
- Manage shops and administrators
- View and manage customer details
- Manage complaints and replies

### Shop Manager
- Manage shop products
- Monitor stock availability
- View customer bookings
- Manage booking details

### Customer
- Browse products
- Add products to cart
- Increase or decrease cart quantities
- Checkout and place bookings
- View bills
- Submit complaints

## Project Structure

```text
ORACLE/
│
├── Client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── Server/
│   ├── manage.py
│   ├── db.sqlite3
│   └── server/
│       ├── settings.py
│       ├── urls.py
│       ├── views.py
│       └── models.py
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Anupriya-Sunil/ORACLE-.git
```

### 2. Frontend Setup

```bash
cd Client
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173/
```

### 3. Backend Setup

Open another terminal:

```bash
cd Server
```

Install Django and required dependencies according to the backend requirements.

Run database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend runs at:

```text
http://127.0.0.1:8000/
```

## API Communication

The React frontend communicates with the Django backend using Axios.

Backend API endpoints handle operations such as:
- District management
- Product management
- Shop management
- Stock management
- Customer management
- Cart and checkout
- Booking and billing

## Developer

**ANU PRIYA**

GitHub: [Anupriya-Sunil](https://github.com/Anupriya-Sunil)

Project Repository: [ORACLE](https://github.com/Anupriya-Sunil/ORACLE-)

---

⭐ If you find this project useful, feel free to explore the repository.
