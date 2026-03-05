// ----------------
// Her har jeg registrer og login-funksjonene. Når funksjonene kjøres, sendes forespørselene til repository-laget.
// Hvis login godkjenner passordet og brukernavnet, får bruker en token som brukes til å utføre lukkede forespørsler.
// ----------------

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'your-secret-key';


const {
    fetchUsername, createCustomer
} = require('../Data/customerRepository');






async function register(req, res) {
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
        res.status(201).json(newCustomer);
        console.log("New Customer:", newCustomer);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
        console.log(error);
    }
}







async function login(req, res) {
    const {
        username,
        password
    } = req.body;
    console.log(username, password);

    try {

        const user = await fetchUsername(username);
        console.log(user);

        console.log(password);
        console.log(user.password);

        // Check if user exists and password is correct
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign({
            username: user.username,
            role: user.role
        }, SECRET_KEY, {
            expiresIn: '1h'
        });

        console.log(token);
        console.log("Role: ", user.role);
        console.log("User: ", user.username);
        console.log("Password: ", user.password);
        res.status(200).json({
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });

    }
}






module.exports = {
    register,
    login
}