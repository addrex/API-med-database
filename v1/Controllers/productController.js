const {
    fetchProducts,
    updatePrice,
    countProducts,
    getOrdersWithCustomer,
    avgProductPrice,
    findAllOrders
} = require('../Data/productRepository.js');




// GET henter alle produkter
async function getAllProducts(req, res) {
    try {
        const products = await fetchProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}




// UPDATE Oppdaterer prisen

async function updateProductPrice(req, res) {
    try {
        const product_id = parseInt(req.params.id);
        const { price } = req.body;

        const updatedProduct = await updatePrice(price, product_id);
        res.json(updatedProduct);
        console.log("Updated Product:", updatedProduct);
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}




// GET produktantall
async function getProductCount(req, res) {
    try {
        const result = await countProducts();
        res.json(result);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}

// GET ordre + kunder
async function getOrdersWithCustomerName(req, res) {
    try {
        const orders = await getOrdersWithCustomer();
        res.json(orders);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}

// GET gjennomsnittlig pris
async function getAverageProductPrice(req, res) {
    try {
        const result = await avgProductPrice();
        res.json(result);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}



// Henter alle ordre (Jeg gadd ikke lage tre nye filer for order-forespørsler, så jeg la alt under product)
async function getOrders(req, res) {
    try {
        const result = await findAllOrders();
        res.json(result);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}



module.exports = {
    getAllProducts,
    updateProductPrice,
    getProductCount,
    getOrdersWithCustomerName,
    getAverageProductPrice,
    getOrders
    
}