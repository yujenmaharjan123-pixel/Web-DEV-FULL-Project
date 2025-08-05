const jwt = require('jsonwebtoken');
const JWT_TOKEN = process.env.JWT_TOKEN;
const authGaurd = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Unauthorized access' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_TOKEN);
        req.user = decoded; // Attach user info to the request object
        next(); // Proceed to the next middleware or route handler
    }
    catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};
module.exports = authGaurd;