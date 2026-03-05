const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    updateProductPrice,
    getProductCount,
    getOrdersWithCustomerName,
    getAverageProductPrice,
    getOrders
} = require('../Controllers/productController.js');




const { authenticateToken, authorizeRoles } = require('../Middleware/authMiddleware');


// GET alle produkter
router.get('/', getAllProducts);

// Antall produkter
router.get('/count', getProductCount);

// Gjennomsnitlig pris
router.get('/average-price', getAverageProductPrice);




// --------------------------          Admin-begrensede endepunkter                   ------------------------------ //


// Henter ordre (jeg gadd ikke lage tre nye filer for order-forespørsler, så jeg la order-forespørsler under product )
router.get('/orders', authenticateToken, authorizeRoles('admin'), getOrders);

//UPDATE oppdaterer prisen
router.put('/:id', authenticateToken, authorizeRoles('admin'), updateProductPrice);

// Ordre med kunde
router.get('/orders-with-customer', authenticateToken, authorizeRoles('admin'), getOrdersWithCustomerName);








module.exports = router;