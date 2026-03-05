// ----------------
// Her er alle middleware-funksjonene. Disse styrer logikken bak om en bruker har tilgang eller ikke.
// ----------------


const jwt = require('jsonwebtoken');
const SECRET_KEY = 'your-secret-key';


function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        console.log("No token found, authenticateToken")
        return res.status(401).json({ error: 'Not authenticated' });
    }
    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, SECRET_KEY);

        // Attach user info to the request
        req.user = decoded;
        console.log("authentacateToken: ", "authorized")
        next();


    } catch (error) {

        console.log(error);
        console.log("authentacateToken: ", "unauthorized")
        return res.status(403).json({ error: 'Unauthorized' });
    }
}






function authorizeRoles(...allowedRoles) { 
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({ error: 'Not authentictaed, log in first' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Not authorized.' });
        }

        next();
    }

}

module.exports = { authenticateToken, authorizeRoles };


