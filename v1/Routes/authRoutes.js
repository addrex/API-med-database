const express = require('express')


const {register, login } = require('../Controllers/authController.js');

const router = express.Router();




// Disse endepunktene er åpne, for at alle kan bruke dem.
router.post('/register', register);
router.post('/login', login);


module.exports = router;




