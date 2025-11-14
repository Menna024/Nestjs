import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

export const validation = (schema:ZodObject)=>{
    return (req:Request, res:Response)=>{
    const data={
        ...req.body,
        ...req.query,
        ...req.params,
    }
    const result = schema.safeParse(data);
    }
}