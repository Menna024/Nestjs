import { ApplicationException, NotFoundException } from "../utils/Error";
import { InvalidTokenException } from "../utils/Error";
 import { verifyJWT } from "../utils/jwt";
import UserModel, { IUser } from "../DB/models/user.model";

import { UserRepository } from "../modules/userModule/user.repo";

export enum TokenTypeEnum{
    access="access",
    refresh="refresh"
}
import { HydratedDocument, ObjectId } from "mongoose";

export interface Payload{
id:ObjectId,
exp:number,
iat:number,
jti:string
}

const userModel= new UserRepository() ;
export const decodeToken=async({
    authorization,tokenType=TokenTypeEnum.access
}:{
    authorization?:string|undefined,tokenType:TokenTypeEnum
}):Promise<{user:HydratedDocument<IUser>,payload:Payload}>=>{
  if(!authorization){
    throw new InvalidTokenException() ;
    }

    if(!authorization.startsWith("Bearer ")){
        throw new InvalidTokenException() ;
    }

    const token=authorization.split(" ")[0];

    if(!token){
        throw new InvalidTokenException() ;
    }

    const payload=verifyJWT(
        token,
        tokenType===TokenTypeEnum.access?
        process.env.ACCESS_SIGNATURE!:
        process.env.REFRESH_SIGNATURE!
    ) as Payload ;

    const user=await userModel.findById(payload.id) ;
    if(!user){
throw new NotFoundException() ; }

return {user,payload} ;
}

export const auth=()=>{
    return async(req:any,res:any,next:any)=>{
        try{
            const authorization=req.headers.authorization ;
            const {user, payload}=await decodeToken({
                authorization,
                tokenType:TokenTypeEnum.access
            }) ;
res.locals.user=user;
res.locals.payload=payload ;
next() ;
        }catch(err){
            next(err) ;
        }
    } ;
}