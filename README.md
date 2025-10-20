# Menu Management API

A comprehensive Node.js backend server for restaurant menu management with categories, subcategories, and items. Built with Express.js and MongoDB.

## �️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Zod** - Schema validation library
- **dotenv** - Environment variable management

## �🚀 Features

- **Category Management**: Create, read, update, and delete menu categories
- **SubCategory Management**: Organize items under categories with optional subcategories
- **Item Management**: Full CRUD operations for menu items with pricing and tax management
- **Simple Search**: Search items by name
- **Tax Management**: Flexible tax configuration at category, subcategory, and item levels
- **Data Validation**: Comprehensive input validation and error handling
- **RESTful API**: Clean and intuitive API endpoints
- **MongoDB Integration**: Efficient data storage with proper relationships

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd guestara
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install development dependencies**
   ```bash
   npm install nodemon dotenv --save-dev
   ```

4. **Environment Setup**
   
   Create or update the `.env` file in the root directory:
   ```env
   DATABASE_URL=mongodb://localhost:27017/guestara
   PORT=3000
   NODE_ENV=development
   ```

   For MongoDB Atlas:
   ```env
   DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/guestara
   PORT=3000
   NODE_ENV=development
   ```

5. **Start the server**
   
   For development (with auto-restart):
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

6. **Verify installation**
   
   Open your browser and visit: `http://localhost:3000/health`
   
   You should see:
   ```json
   {
     "status": "OK",
     "message": "Menu Management Server is running",
     "timestamp": "2025-10-19T..."
   }
   ```

## 📁 Project Structure

```
guestara/
├── server.js                  # Entry point
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
└── src/
    ├── app.js                # Express app configuration
    ├── config/
    │   └── database.js       # MongoDB connection
    ├── models/
    │   ├── Category.js       # Category schema
    │   ├── SubCategory.js    # SubCategory schema
    │   └── Item.js           # Item schema
    ├── controllers/
    │   ├── categoryController.js
    │   ├── subcategoryController.js
    │   ├── itemController.js
    │   └── searchController.js
    ├── routes/
    │   ├── categoryRoutes.js
    │   ├── subcategoryRoutes.js
    │   ├── itemRoutes.js
    │   └── searchRoutes.js
    └── middleware/
        ├── validation.js     # Input validation
        ├── errorHandler.js   # Error handling
        └── logger.js         # Request logging
```

## 🔌 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Categories

#### Create Category
```http
POST /api/categories
```

**Request Body:**
```json
{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Hot and cold beverages including coffee, tea, and juices",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage"
}
```

#### Get All Categories
```http
GET /api/categories
```

#### Get Category by ID or Name
```http
GET /api/categories/{id_or_name}
```

#### Update Category
```http
PATCH /api/categories/{id}
```

**Request Body (Full or partial update):**
```json
{
  "name": "Beverages Updated",
  "image": "https://example.com/beverages-updated.jpg",
  "description": "Updated description for beverages category",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage"
}
```

**Or partial update (only fields to update):**
```json
{
  "name": "Beverages Updated via PATCH",
  "description": "Updated description using partial update"
}
```

#### Delete Category
```http
DELETE /api/categories/{id}
```

#### Get Category with Full Details
```http
GET /api/categories/{id}/full
```

### SubCategories

#### Create SubCategory
```http
POST /api/subcategories
```

**Request Body:**
```json
{
  "name": "Hot Beverages",
  "image": "https://example.com/hot-beverages.jpg",
  "description": "Coffee, tea, and other hot drinks",
  "categoryId": "category_object_id",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage"
}
```

#### Get All SubCategories
```http
GET /api/subcategories
```

#### Get SubCategories by Category
```http
GET /api/subcategories/category/{categoryId}
```

#### Get SubCategory by ID or Name
```http
GET /api/subcategories/{id_or_name}
```

#### Update SubCategory
```http
PATCH /api/subcategories/{id}
```

**Example Update:**
```json
{
  "name": "Hot Beverages Updated",
  "description": "Updated description for hot beverages"
}
```

#### Delete SubCategory
```http
DELETE /api/subcategories/{id}
```

#### Get SubCategory with Items
```http
GET /api/subcategories/{id}/items
```

### Items

#### Create Item
```http
POST /api/items
```

**Request Body:**
```json
{
  "name": "Cappuccino",
  "image": "https://example.com/cappuccino.jpg",
  "description": "Rich espresso with steamed milk and foam",
  "categoryId": "category_object_id",
  "subcategoryId": "subcategory_object_id",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage",
  "baseAmount": 150,
  "discount": 10
}
```

#### Get All Items
```http
GET /api/items
```

#### Get Items by Category
```http
GET /api/items/category/{categoryId}
```

#### Get Items by SubCategory
```http
GET /api/items/subcategory/{subcategoryId}
```

#### Get Direct Items by Category (no subcategory)
```http
GET /api/items/category/{categoryId}/direct
```

#### Get Item by ID or Name
```http
GET /api/items/{id_or_name}
```

#### Update Item
```http
PATCH /api/items/{id}
```

**Example Update:**
```json
{
  "name": "Cappuccino Premium",
  "baseAmount": 180,
  "discount": 15
}
```

#### Delete Item
```http
DELETE /api/items/{id}
```

### Search

#### Search Items by Name
```http
GET /api/search/items?name=coffee
```

**Example Response:**
```json
{
  "success": true,
  "count": 2,
  "searchTerm": "coffee",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Coffee Latte",
      "description": "Rich coffee with steamed milk",
      "categoryId": { "name": "Beverages" },
      "subcategoryId": { "name": "Hot Drinks" },
      "baseAmount": 180,
      "discount": 10,
      "totalAmount": 170
    }
  ]
}
```

## � Update Operations with PATCH

### **PATCH Requests** ⭐ **Single Update Method**
- Flexible update method for both full and partial updates
- Only provided fields are validated and updated
- Efficient and user-friendly
- **Full Update Example**: `PATCH /api/categories/{id}` with all category fields
- **Partial Update Example**: `PATCH /api/categories/{id}` with just `{"name": "New Name"}`

### **Benefits of Using Only PATCH**
- **Simplicity**: Single endpoint for all update operations
- **Flexibility**: Can update one field or all fields as needed
- **Efficiency**: Only processes and validates provided fields
- **Better UX**: No need to send entire resource for small changes

## �📊 Data Models

### Category Schema
```javascript
{
  name: String (required, unique, 2-100 chars)
  image: String (required, valid URL)
  description: String (required, 10-500 chars)
  taxApplicability: Boolean (required)
  tax: Number (0-100, required if taxApplicability is true)
  taxType: String (enum: ['percentage', 'fixed'])
  createdAt: Date
  updatedAt: Date
}
```

### SubCategory Schema
```javascript
{
  name: String (required, 2-100 chars)
  image: String (required, valid URL)
  description: String (required, 10-500 chars)
  categoryId: ObjectId (required, ref: Category)
  taxApplicability: Boolean (default: inherit from category)
  tax: Number (0-100, default: inherit from category)
  taxType: String (enum: ['percentage', 'fixed'])
  createdAt: Date
  updatedAt: Date
}
```

### Item Schema
```javascript
{
  name: String (required, 2-100 chars)
  image: String (required, valid URL)
  description: String (required, 10-500 chars)
  categoryId: ObjectId (required, ref: Category)
  subcategoryId: ObjectId (optional, ref: SubCategory)
  taxApplicability: Boolean (required)
  tax: Number (0-100, required if taxApplicability is true)
  taxType: String (enum: ['percentage', 'fixed'])
  baseAmount: Number (required, positive)
  discount: Number (default: 0, min: 0, max: baseAmount)
  totalAmount: Number (calculated: baseAmount - discount)
  createdAt: Date
  updatedAt: Date
}
```

## 🧪 Testing with Postman

### 1. Import Collection
Create a new Postman collection and add these requests:

### 2. Environment Variables
Set up environment variables in Postman:
- `base_url`: `http://localhost:3000/api`

### 3. Sample Test Flow

1. **Create a Category**
   ```
   POST {{base_url}}/categories
   ```

2. **Create a SubCategory**
   ```
   POST {{base_url}}/subcategories
   ```

3. **Create an Item**
   ```
   POST {{base_url}}/items
   ```

4. **Search Items**
   ```
   GET {{base_url}}/search/items?name=item_name
   ```

### 4. Sample Test Data

**Category:**
```json
{
  "name": "Main Course",
  "image": "https://example.com/main-course.jpg",
  "description": "Delicious main course dishes including vegetarian and non-vegetarian options",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage"
}
```

**SubCategory:**
```json
{
  "name": "Vegetarian",
  "image": "https://example.com/vegetarian.jpg",
  "description": "Pure vegetarian dishes made with fresh ingredients",
  "categoryId": "CATEGORY_ID_FROM_PREVIOUS_RESPONSE"
}
```

**Item:**
```json
{
  "name": "Paneer Butter Masala",
  "image": "https://example.com/paneer-butter-masala.jpg",
  "description": "Cottage cheese cubes in rich tomato-based creamy gravy",
  "categoryId": "CATEGORY_ID",
  "subcategoryId": "SUBCATEGORY_ID",
  "taxApplicability": true,
  "tax": 18,
  "taxType": "percentage",
  "baseAmount": 320,
  "discount": 20
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | MongoDB connection string | `mongodb://localhost:27017/guestara` |
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |

### MongoDB Configuration

The application automatically creates the necessary collections and indexes. Make sure your MongoDB instance is running before starting the server.

## 🚨 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"] // For validation errors
}
```

### Common HTTP Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## 📝 Logging

The application logs all requests with:
- Timestamp
- HTTP method
- Request URL
- Client IP
- Request body (for POST/PUT requests)

## 🔒 Validation Rules

### Category
- Name: Required, 2-100 characters, unique
- Image: Required, valid URL
- Description: Required, 10-500 characters
- Tax: 0-100 if applicable
- Tax Type: 'percentage' or 'fixed' if applicable

### SubCategory
- Name: Required, 2-100 characters
- Image: Required, valid URL
- Description: Required, 10-500 characters
- Category ID: Required, valid ObjectId
- Tax settings inherit from category by default

### Item
- Name: Required, 2-100 characters
- Image: Required, valid URL
- Description: Required, 10-500 characters
- Base Amount: Required, positive number
- Discount: Optional, cannot exceed base amount
- Total Amount: Automatically calculated

## 🛠️ Development

### Adding New Features

1. Create model in `src/models/`
2. Create controller in `src/controllers/`
3. Create routes in `src/routes/`
4. Add validation in `src/middleware/validation.js`
5. Update `src/app.js` to include new routes

### Database Indexes

The application creates these indexes for optimal performance:
- Category: `name`
- SubCategory: `categoryId + name`, `name`
- Item: `name`, `categoryId`, `subcategoryId`, text index for search

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check DATABASE_URL in .env file
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing process on port 3000

3. **Validation Errors**
   - Check request body format
   - Ensure all required fields are present
   - Verify data types match schema

4. **Module Not Found**
   - Run `npm install` to install dependencies
   - Check if file paths are correct

### Debug Mode

Set `NODE_ENV=development` in your .env file to get detailed error messages including stack traces.

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.