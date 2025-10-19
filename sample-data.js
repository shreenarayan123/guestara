// Sample data for testing the Menu Management API
// Use this data with Postman or any HTTP client

// Sample Category
const sampleCategory = {
  name: "Main Course",
  image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500",
  description: "Delicious main course dishes including vegetarian and non-vegetarian options with authentic flavors",
  taxApplicability: true,
  tax: 18,
  taxType: "percentage"
};

// Sample SubCategory (use the category ID from the response above)
const sampleSubCategory = {
  name: "Vegetarian",
  image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
  description: "Pure vegetarian dishes made with fresh ingredients and traditional cooking methods",
  categoryId: "REPLACE_WITH_CATEGORY_ID"
  // taxApplicability and tax will inherit from category if not specified
};

// Sample Item (use the category and subcategory IDs from responses above)
const sampleItem = {
  name: "Paneer Butter Masala",
  image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
  description: "Cottage cheese cubes cooked in rich tomato-based creamy gravy with butter and aromatic spices",
  categoryId: "REPLACE_WITH_CATEGORY_ID",
  subcategoryId: "REPLACE_WITH_SUBCATEGORY_ID",
  taxApplicability: true,
  tax: 18,
  taxType: "percentage",
  baseAmount: 320,
  discount: 20
  // totalAmount will be calculated automatically (320 - 20 = 300)
};

// Additional Sample Items
const additionalItems = [
  {
    name: "Cappuccino",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500",
    description: "Rich espresso with steamed milk and a thick layer of foam, served hot",
    categoryId: "REPLACE_WITH_CATEGORY_ID",
    subcategoryId: "REPLACE_WITH_SUBCATEGORY_ID",
    taxApplicability: true,
    tax: 18,
    taxType: "percentage",
    baseAmount: 150,
    discount: 10
  },
  {
    name: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500",
    description: "Fresh romaine lettuce with Caesar dressing, croutons, and parmesan cheese",
    categoryId: "REPLACE_WITH_CATEGORY_ID",
    subcategoryId: null, // Direct under category
    taxApplicability: true,
    tax: 12,
    taxType: "percentage",
    baseAmount: 280,
    discount: 0
  }
];

// Complete test flow:
// 1. POST /api/categories with sampleCategory
// 2. Copy the returned category._id
// 3. Replace REPLACE_WITH_CATEGORY_ID in sampleSubCategory and POST /api/subcategories
// 4. Copy the returned subcategory._id
// 5. Replace IDs in sampleItem and POST /api/items
// 6. Test search: GET /api/search/items?name=paneer

module.exports = {
  sampleCategory,
  sampleSubCategory,
  sampleItem,
  additionalItems
};