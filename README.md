# Production Planning Frontend – Autoflex Technical Test

Frontend web application developed for the Autoflex technical challenge.

This project consumes a REST API built with Java + Spring Boot and provides a graphical interface to manage products, raw materials, recipes, and production planning.

---

## 📌 Objective

The system allows:

- Managing products
- Managing raw materials
- Associating raw materials to products (Bill of Materials)
- Calculating which products can be produced based on available stock
- Prioritizing higher-value products
- Displaying the total potential production revenue

The production planning logic is implemented in the backend and consumed by this frontend application.

---

## 🧠 Business Rule (Core Logic)

The production planning endpoint:

1. Sorts products by unit price (DESC)
2. Calculates the maximum producible quantity using integer division
3. Simulates stock consumption (virtual stock)
4. Continues calculation for the next product
5. Returns total production value

This frontend focuses on clearly visualizing this prioritization and calculation result.

---

## 🏗 Tech Stack

- React 18
- TypeScript
- Vite
- Axios
- Tailwind CSS
- Responsive Layout

---

## 📡 API Integration

The frontend consumes the following endpoints:

### Products

- GET /api/products
- POST /api/products
- PUT /api/products/{id}
- DELETE /api/products/{id}

### Raw Materials

- GET /api/raw-materials
- POST /api/raw-materials
- PUT /api/raw-materials/{id}
- DELETE /api/raw-materials/{id}

### Recipes

- POST /api/recipes
- GET /api/recipes/product/{productId}
- DELETE /api/recipes/{id}

### Production Planning (Main Feature)

- GET /api/production-plan

---

## 🖥 Features Implemented

✔ Product CRUD  
✔ Raw Material CRUD  
✔ Product–Raw Material Association  
✔ Production Planning Visualization  
✔ Total Potential Revenue Display  
✔ Responsive Interface

---

## 🎯 Production Planning Visualization

The interface highlights:

- Product priority (based on price)
- Quantity suggested for production
- Individual total value
- Overall total revenue
- Products that cannot be produced (quantity = 0)

---

## 🚀 How to Run

```bash
npm install
npm run dev
```
