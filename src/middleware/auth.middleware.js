import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
    let token;

    // Check if Authorization header exists and starts with Bearer
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Extract token from Bearer <token>
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user to request (exclude password)
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: 'User account not found. Please log in again.',
                });
            }

            // Token is valid, proceed
            next();
        } catch (error) {
            console.error('Auth middleware error:', error.message);

            // Provide specific error messages based on error type
            let message = 'Authentication failed. Please log in again.';

            if (error.name === 'TokenExpiredError') {
                message = 'Your session has expired. Please log in again.';
            } else if (error.name === 'JsonWebTokenError') {
                message = 'Invalid authentication token. Please log in again.';
            } else if (error.name === 'NotBeforeError') {
                message = 'Token not yet active. Please try again.';
            }

            return res.status(401).json({
                success: false,
                message,
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. Please log in to continue.',
        });
    }
};
