const express = require('express');
const customerRoutes = require('./v1/Routes/customerRoutes');
const productRoutes = require('./v1/Routes/productRoutes');
const authRoutes = require('./v1/Routes/authRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Routes
app.use('/customers', customerRoutes);
app.use('/products', productRoutes);
app.use('/auth', authRoutes);


app.listen(PORT, () => {
    console.log('Server running at http://localhost:3000');
});