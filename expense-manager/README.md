# Expense Manager - Next.js Application

A modern expense management application built with **Next.js 15**, **TypeScript**, **Prisma ORM**, **Tailwind CSS**, and **MySQL**.

## 🚀 Project Structure

```
expense-manager/
├── app/
│   ├── api/
│   │   └── expenses/           # API Routes for CRUD operations
│   │       ├── route.ts        # GET all, POST new expense
│   │       └── [id]/
│   │           └── route.ts    # GET, PUT, DELETE specific expense
│   ├── components/
│   │   ├── AddExpenseForm.tsx  # Form to add new expenses
│   │   └── ExpenseList.tsx     # Display all expenses
│   ├── generated/
│   │   └── prisma/             # Generated Prisma Client
│   ├── lib/
│   │   └── prisma.ts           # Prisma Client singleton
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── prisma/
│   ├── schema.prisma           # Database schema definition
│   └── migrations/             # Database migration files
├── .env                        # Environment variables
├── .env.example                # Example environment variables
├── prisma.config.ts            # Prisma configuration
└── package.json
```

## 📋 Database Configuration

The application uses MySQL with the following connection string:

```
DATABASE_URL="mysql://root:mitraj@localhost:3306/labwork"
```

### Existing Table: `products`

```sql
CREATE TABLE products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The table has been automatically mapped by Prisma and is used for expense management.

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- MySQL 8.0+
- Database: `labwork` with root access

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

The `.env` file is already configured with:

```env
DATABASE_URL="mysql://root:mitraj@localhost:3306/labwork"
```

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. View Database Schema

To view the introspected schema:

```bash
cat prisma/schema.prisma
```

## 📚 API Endpoints

### Get All Expenses
```
GET /api/expenses
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "product_id": 1,
      "title": "Grocery",
      "category": "Food",
      "price": "500.00",
      "description": "Weekly groceries",
      "created_at": "2026-01-04T10:30:00Z"
    }
  ]
}
```

### Get Specific Expense
```
GET /api/expenses/:id
```

### Create New Expense
```
POST /api/expenses
Content-Type: application/json

{
  "title": "Lunch",
  "category": "Food",
  "price": "250.50",
  "description": "Office lunch"
}
```

### Update Expense
```
PUT /api/expenses/:id
Content-Type: application/json

{
  "title": "Updated Lunch",
  "price": "300.00"
}
```

### Delete Expense
```
DELETE /api/expenses/:id
```

## 🎨 Features

✅ **Full CRUD Operations** - Create, Read, Update, Delete expenses  
✅ **Type-Safe** - Built with TypeScript  
✅ **Database-Driven** - Connected to MySQL via Prisma  
✅ **Modern UI** - Tailwind CSS styling  
✅ **API Routes** - RESTful API with Next.js  
✅ **Responsive Design** - Mobile-friendly interface  
✅ **Error Handling** - Comprehensive error management  
✅ **Loading States** - User feedback during operations

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

### Lint Code

```bash
npm run lint
```

## 🔧 Prisma Commands

### Introspect Database (Pull Schema)
```bash
npx prisma db pull
```

### View Database in Prisma Studio
```bash
npx prisma studio
```

### Create Migration (if schema changes)
```bash
npx prisma migrate dev --name migration_name
```

### Reset Database
```bash
npx prisma migrate reset
```

## 📦 Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type-safe JavaScript
- **Prisma 7** - ORM for database operations
- **MySQL** - Relational database
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management in components

## 🚀 Performance Optimizations

- Automatic Prisma Client generation with optimized output
- Singleton pattern for Prisma Client to avoid multiple instances
- Query logging in development mode
- Efficient API routes with error handling
- Client-side caching and revalidation

## 📝 Notes

- Prisma Client is generated in `app/generated/prisma/`
- All API responses follow a consistent format with `success` and `data/error` fields
- The application uses incremental static regeneration for optimal performance
- Database connection is managed through Prisma's connection pooling

## 🐛 Troubleshooting

### Connection Issues
```bash
# Test database connection
npx prisma db execute --stdin < /dev/null
```

### Regenerate Client
```bash
rm -rf app/generated/prisma
npx prisma generate
```

### Clear Cache and Rebuild
```bash
rm -rf .next
npm run build
```

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Expense Tracking!** 💰
"# expense-manager" 
