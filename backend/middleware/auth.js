function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Authorization token is required.' });
    }

    if (token === 'dummy-jwt-token') {
        next(); // Token is valid, proceed to the next middleware/route handler
    } else {
        return res.status(403).json({ message: 'Invalid token.' });
    }
}

module.exports = authMiddleware;