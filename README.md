# Finance Data Processing and Access Control System

A comprehensive Node.js backend API for managing financial records with role-based access control.

## Features

- **Authentication**: JWT-based authentication
- **Role-Based Access Control (RBAC)**:
  - VIEWER: Can only view dashboard
  - ANALYST: Can view records and dashboard (own records only)
  - ADMIN: Full CRUD access and user management
- **Financial Records**: Create, read, update, and delete financial records
- **Dashboard**: Aggregate financial data with category-wise breakdown
- **Data Filtering**: Filter by type, category, and date range
- **Pagination**: Paginated API responses
- **Soft Delete**: Records are soft-deleted, not permanently removed
- **Error Handling**: Comprehensive error handling and validation
- **Logging**: Morgan HTTP logging with file-based logging

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Validation**: express-validator
- **Password Hashing**: bcryptjs
- **HTTP Logging**: Morgan

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/Ramshiva1905/finance-backend.git
cd finance-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```
Edit `.env` and add your MongoDB URI and JWT secret

4. **Create admin user**
```bash
node scripts/createAdmin.js
```

5. **Start the server**
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/          # Mongoose schemas
├── routes/          # API routes
├── services/        # Business logic
└── utils/          # Helper functions

scripts/
└── createAdmin.js  # Script to create admin user

logs/               # Application logs
```

## API Documentation

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Users (Admin Only)

#### Create User
```http
POST /api/users
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "ANALYST"
}
```

#### Get All Users
```http
GET /api/users?page=1&limit=10&role=ANALYST&status=ACTIVE
Authorization: Bearer <token>
```

#### Get User by ID
```http
GET /api/users/:id
Authorization: Bearer <token>
```

#### Update User
```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "status": "INACTIVE"
}
```

#### Delete User
```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

### Financial Records

#### Create Record (Admin Only)
```http
POST /api/records
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 50000,
  "type": "INCOME",
  "category": "Salary",
  "date": "2024-01-15T00:00:00.000Z",
  "description": "Monthly salary"
}
```

#### Get All Records
```http
GET /api/records?page=1&limit=10&type=INCOME&category=Salary
Authorization: Bearer <token>
```

#### Get Record by ID
```http
GET /api/records/:id
Authorization: Bearer <token>
```

#### Update Record (Admin Only)
```http
PUT /api/records/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 55000,
  "description": "Updated salary"
}
```

#### Delete Record (Admin Only)
```http
DELETE /api/records/:id
Authorization: Bearer <token>
```

### Dashboard

#### Get Dashboard Summary
```http
GET /api/dashboard/summary
Authorization: Bearer <token>
```

Response includes:
- Total income
- Total expense
- Net balance
- Category-wise breakdown
- Recent transactions

## Role Permissions

### VIEWER
- ✅ View dashboard
- ❌ Cannot view/create/update/delete records
- ❌ Cannot manage users

### ANALYST
- ✅ View dashboard
- ✅ View own records only
- ❌ Cannot create/update/delete records
- ❌ Cannot manage users

### ADMIN
- ✅ Full access to all endpoints
- ✅ Manage users
- ✅ View/create/update/delete all records
- ✅ View all dashboards

## Testing with Postman

1. Import `postman-collection.json` into Postman
2. Set environment variables (token, userId, recordId, etc.)
3. Run requests in order:
   - Login
   - Create users
   - Create records
   - View records
   - Test RBAC

## Environment Variables

```env
PORT                 # Server port (default: 5000)
MONGODB_URI         # MongoDB connection string
JWT_SECRET          # JWT secret key
JWT_EXPIRE          # JWT expiration time (default: 7d)
NODE_ENV            # Environment (development/production)
LOG_LEVEL           # Log level (debug/info/warn/error)
```

## Scripts

```bash
# Start development server
npm run dev

# Start production server
npm start

# Create admin user
node scripts/createAdmin.js
```

## Error Handling

API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

**HTTP Status Codes:**
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Server Error

## Security Considerations

1. Change `JWT_SECRET` in production
2. Use HTTPS in production
3. Keep `.env` file secure (add to `.gitignore`)
4. Validate and sanitize all inputs
5. Use environment variables for sensitive data

## Logging

Logs are stored in the `logs/` directory:
- `error.log`: Error-level logs
- `warn.log`: Warning-level logs
- `info.log`: Info-level logs
- `debug.log`: Debug-level logs

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues or questions, please open an issue on GitHub.

## Author

Your Name - [@Ramshiva]