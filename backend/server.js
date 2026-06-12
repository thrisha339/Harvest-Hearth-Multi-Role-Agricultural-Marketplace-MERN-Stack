// server.js 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const { Order } = require('./models'); 
const { authMiddleware } = require('./utils'); 
// Import Route Handlers
const authRoutes = require('./authRoutes');
const farmerRoutes = require('./farmerRoutes');
const restaurantRoutes = require('./restaurantRoutes');
const customerRoutes = require('./customerRoutes');


const app = express();
app.use(express.json()); // Middleware for parsing JSON body
app.use(cors()); // Enable CORS for client-server communication
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve static uploaded files

// ---------------- MONGODB CONNECTION ----------------
mongoose.connect('mongodb://localhost:27017/FarmerRestaurantCustomer', {})
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

// ---------------- ROUTE MOUNTING (MODULAR ROUTES) ----------------

// Auth Routes (Login/Register)
app.use('/api', authRoutes);

// Farmer Routes (Produce CRUD, Inventory/Orders Dashboard)
app.use('/api/farmer', farmerRoutes);

// Restaurant Routes (Menu CRUD, Dashboard)
app.use('/api/restaurant', restaurantRoutes);

// Customer Routes (Order Placement, Browsing)
app.use('/api', customerRoutes);


// ---------------- GLOBAL ORDER STATUS UPDATE (USED BY FARMER AND RESTAURANT) ----------------
// Route: PUT /api/orders/:id/status
app.put('/api/orders/:id/status', authMiddleware, async (req, res) => {
    const { status } = req.body;
    
    // 1. Basic Validation
    if (!['accepted', 'delivered', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        // 2. Seller Authorization Check
        const userIdString = req.user.id.toString();

        const userIsFarmerSeller = order.farmerId && order.farmerId.toString() === userIdString && req.user.role === 'farmer';
        const userIsRestaurantSeller = order.sellerRestaurantId && order.sellerRestaurantId.toString() === userIdString && req.user.role === 'restaurant';
        
        if (!userIsFarmerSeller && !userIsRestaurantSeller) {
            return res.status(403).json({ message: 'You are not authorized to update this order status.' });
        }
        // 3. Status Update and Save
        order.status = status;
        await order.save({ validateModifiedOnly: true }); 
        
        res.json(order);

    } catch (error) {
        console.error("FAILED TO UPDATE ORDER STATUS (SERVER):", error); 
        res.status(500).json({ message: 'Failed to update order status due to server error.' });
    }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));