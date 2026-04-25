# MERN Item Manager

This is a full-stack MERN application for managing items with name, description, and price.

## Prerequisites
- Node.js and npm installed
- MongoDB Atlas account with connection string

## Project Structure

```
mern-item-manager/
├── backend/
│   ├── models/Item.js
│   ├── routes/items.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── api.js
    │   └── components/
    │       ├── ItemForm.jsx
    │       └── ItemList.jsx
    ├── index.html
    ├── vite.config.js
    ├── .env
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update `.env` with your MongoDB Atlas connection string:
   ```
   MONGO_URI=your_mongodb_atlas_connection_string_here
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will typically run on `http://localhost:5173`

## Features

- **Create Items**: Add items with name, description, and price
- **View Items**: See all items in a list
- **Delete Items**: Remove items from the database
- **Update Items**: Modify existing items (backend ready, frontend can be extended)

## API Endpoints

- `GET /api/items` - Get all items
- `POST /api/items` - Create a new item
- `PUT /api/items/:id` - Update an item
- `DELETE /api/items/:id` - Delete an item

## Deployment

### Deploy Backend (Render.com)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set root directory to `backend`
4. Set start command to `node server.js`
5. Add environment variable `MONGO_URI`

### Deploy Frontend (Netlify)
1. Create a new site on Netlify
2. Connect your GitHub repository
3. Set base directory to `frontend`
4. Set build command to `npm run build`
5. Set publish directory to `dist`
6. Add environment variable `VITE_API_URL` with your Render backend URL

## Troubleshooting

- If you get CORS errors, ensure the backend is running
- Make sure your MongoDB connection string is correct
- Check that both frontend and backend are running on correct ports
- Update `VITE_API_URL` in frontend/.env if needed
