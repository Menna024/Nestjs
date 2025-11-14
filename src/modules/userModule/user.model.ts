import { IUser } from '../../DB/models/user.model';
import { Model, Document } from 'mongoose';   
import mongoose, { Schema } from "mongoose";

export interface IUserModel extends IUser {
    _id?: string;
    createdAt?: Date;
    updatedAt?: Date;
    isCredentialsChanged:Date;
    extra: 
    {
        name:string;
    }
}

const userSchema = new Schema<IUserModel>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isCredentialsChanged:{type:Date, default:new Date()},
    extra:
    {
        name:{type:String, default:"user"}
    }
}, { timestamps: true });

export default mongoose.model<IUserModel>('User', userSchema);
