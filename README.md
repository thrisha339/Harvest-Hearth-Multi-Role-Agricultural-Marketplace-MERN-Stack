# Harvest & Hearth - Farm-to-Table Marketplace Platform

## Overview

Harvest & Hearth is a full-stack MERN application that connects Farmers, Restaurants, and Customers through a digital marketplace. The platform enables farmers to list produce, restaurants to manage menus, and customers to purchase fresh products while providing secure authentication and order management.

## Features

### Authentication & Authorization

* JWT-based authentication
* Secure password hashing using bcrypt
* Role-Based Access Control (Farmer, Restaurant, Customer)

### Farmer Module

* Add and manage produce listings
* Upload product images
* Update inventory and pricing
* View customer orders
* Manage order status

### Restaurant Module

* Create and manage menu items
* Purchase produce from farmers
* View purchase history
* Manage sales orders

### Customer Module

* Browse available produce and restaurant menus
* Place orders
* Track order status
* View order history

### Order Management

* End-to-end order lifecycle
* Inventory synchronization
* Order status updates:

  * Pending
  * Accepted
  * Rejected
  * Delivered

## Tech Stack

### Frontend

* React.js
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Multer

### Tools

* Git
* GitHub
* Postman

## Project Structure

```bash
farm-to-restaurant/
├── backend/
├── src/
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## Setup

### Frontend
npm install
npm start

### Backend
cd backend
npm install
npm start