import jwt from 'jsonwebtoken';

export const generateToken = (userPayload) => {
    return jwt.sign(userPayload, process.env.JWT_SECRET_KEY);
}

export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET_KEY)
}