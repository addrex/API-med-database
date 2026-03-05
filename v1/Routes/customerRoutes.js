const express = require('express');
const router = express.Router();
const {
    getAllCustomers,
    getCustomerById,
    createNewCustomer,
    updateExistingCustomer,
    deleteExistingCustomer
} = require('../Controllers/customerController.js');

const { authenticateToken, authorizeRoles } = require('../Middleware/authMiddleware');






// -----------------   Routes ----------------- //




// GET henter alle kunder. Begge disse get-endepunktene er begrenset til admin, fordi sensitiv data om kunder er lagret.
router.get('/', authenticateToken, authorizeRoles('admin'), getAllCustomers);

// GET henter individuelle kunder. Begge disse get-endepunktene er begrenset til admin, fordi sensitiv data om kunder er lagret.
router.get('/:id', authenticateToken, authorizeRoles('admin'), getCustomerById);



// Resten er også begrenset til admin, slik at en vanlig kunde ikke kan endre kunde-data.


// POST create a new customer
router.post('/', authenticateToken, authorizeRoles('admin'), createNewCustomer);

// PUT update a customer
router.put('/:id', authenticateToken, authorizeRoles('admin'), updateExistingCustomer);

// DELETE a customer
router.delete('/:id',  authenticateToken, authorizeRoles('admin'), deleteExistingCustomer);




module.exports = router;