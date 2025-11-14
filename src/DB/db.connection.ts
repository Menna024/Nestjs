import mongoose from 'mongoose';
import { ApplicationException } from '../utils/Error';
export const dbConnection = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/socialapp");
        console.log('Connected to MongoDB');
    } catch (error) {
        throw new ApplicationException('Failed to connect to MongoDB', 500);
    }
    return mongoose.connection;
}