
import jwt, { JwtPayload, Secret } from 'jsonwebtoken';

export const createJWT = (payload:string | object | Buffer, secret:string, options?:jwt.SignOptions) => {
    return jwt.sign(payload, secret, options);
}

export const verifyJWT = (token:string, secret:Secret):JwtPayload|string => {
    return jwt.verify(token, secret) ;
}