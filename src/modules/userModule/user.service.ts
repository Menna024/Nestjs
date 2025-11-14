import { compareHash, createHash } from '../../utils/hash';
import { NextFunction, Request, Response } from "express";
import userModel, { IUser } from "../../DB/models/user.model";
import { DBRepo } from "../../DB/DBRepo";
import { UserRepository } from "./user.repo";
import { loginDTO } from './user.dto';
import { InvalidCredentialsException } from '../../utils/Error';
import { createJWT } from '../../utils/jwt';
import { decodeToken, TokenTypeEnum } from '../../middleware/auth.middleware';
import { HydratedDocument } from 'mongoose';
import { uploadFile } from '../../utils/multer/multer';
interface IUserServices{
    sayHello(req:Request, res:Response, next:NextFunction):Response;}
    
export class UserServices implements IUserServices{
   private userModel = new UserRepository();
    constructor() {}
   
    async signup(req:Request, res:Response, next:NextFunction): Promise<Response> {
        const { name, email, password } = req.body;
        const isExists = await this.userModel.findOne({ filter: { email } });
        if (isExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await createHash(password);
        const user = await this.userModel.create({ name, email, password:hashedPassword });
        return res.json({ message: 'User created successfully', user });
    }

    sayHello(req:Request, res:Response, next:NextFunction): Response {
        return res.json({ message: 'Hello World' });
    }


    login = async(req:Request, res:Response, next:NextFunction): Promise<Response> => {
        const { email, password }:loginDTO = req.body;
        const user = await this.userModel.findOne({ filter: { email } });
if (!user || !(await compareHash(password, user.password))) {
  throw new InvalidCredentialsException();
}


        const accessToken:string = createJWT({ id: user._id }, process.env.ACCESS_SIGNATURE!, { expiresIn: '15m' });
        const refreshToken:string = createJWT({ id: user._id }, process.env.REFRESH_SIGNATURE!, { expiresIn: '7d' });

        return res.json({ message: 'Login successful', accessToken, refreshToken });
    }

    refreshToken = async(req:Request, res:Response) => {
            const authorization = req.headers.authorization;
            if (!authorization) {
                throw new InvalidCredentialsException('No token provided');
            }

            const {user,payload}= await decodeToken({
                authorization,
                tokenType:TokenTypeEnum.refresh
            }) ;

            const newAccessToken:string = createJWT({ id: user._id }, process.env.ACCESS_SIGNATURE!, { expiresIn: '1 H' });

            return res.json({ message: 'Token refreshed successfully', accessToken: newAccessToken });
        }

        getUser= async(req:Request, res:Response, next:NextFunction): Promise<Response> => {
            const user = res.locals.user ;
            return res.json({ user });
        }

       
        updateProfileImage= async(req:Request, res:Response) => {
     console.log(req.file) ;
        }


  uploadSingleFile = async (req: Request, res: Response) => {
try {
if (!req.file) return res.status(400).json({ message: "No file uploaded" });

const fileUrl = await uploadFile({ fileType: [req.file.mimetype] });
res.json({ message: "File uploaded successfully", fileUrl });
} catch (error) {
console.error(error);
res.status(500).json({ message: "Upload failed", error });
}
};

  uploadMultipleFiles = async (req: Request, res: Response) => {
try {
if (!req.files || !Array.isArray(req.files))
return res.status(400).json({ message: "No files uploaded" });

const results = await Promise.all(
  req.files.map(async (file: Express.Multer.File) => await uploadFile({ fileType: [file.mimetype] }))
);


res.json({ message: "Files uploaded successfully", files: results });
} catch (error) {
console.error(error);
res.status(500).json({ message: "Upload failed", error });
}
};
    }
