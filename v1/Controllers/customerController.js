const bcrypt = require('bcrypt');

const {
    fetchCustomers,
    fetchSingleCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer
} = require('../Data/customerRepository'); 



// GET hent alle kunder
async function getAllCustomers(req, res) {
    try {
        const customers = await fetchCustomers();
        res.json(customers);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

// GET hent kunde med id
async function getCustomerById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const customer = await fetchSingleCustomer(id);
        res.json(customer);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

// POST create a new customer
async function createNewCustomer(req, res) {
    try {
        const {
            first_name,
            last_name,
            email,
            address_id,
            age,
            phone,
            role,
            password,
            username
        } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Hashed password: ", hashedPassword)

        const newCustomer = await createCustomer(first_name, last_name, email, address_id, age, phone, role, hashedPassword, username);
        res.json(newCustomer);
        console.log("New Customer:", newCustomer);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
        console.log(error);
    }
}

// PUT oppdatere en kunde
async function updateExistingCustomer(req, res) {
    try {
        const customer_id = parseInt(req.params.id);
        const {
            first_name,
            last_name,
            email,
            address_id,
            age,
            phone,
            role,
            password,
            username
        } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Hashed password: ", hashedPassword)

        const updatedCustomer = await updateCustomer(first_name, last_name, email, address_id, age, phone, role, hashedPassword, username, customer_id);
        res.json(updatedCustomer);
        console.log("Updated Customer:", updatedCustomer);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

// DELETE sletter en bruker
async function deleteExistingCustomer(req, res) {
    try {
        const id = parseInt(req.params.id);
        const result = await deleteCustomer(id);
        res.json({
            message: `Deleted customer ${id}`,
            result
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

module.exports = {
    getAllCustomers,
    getCustomerById,
    createNewCustomer,
    updateExistingCustomer,
    deleteExistingCustomer
};