import z from "zod";
import { forgetPasswordSchema, loginSchema, signupValidation } from "./user.validation";

type signupDTO = z.infer<typeof signupValidation>;   
export type loginDTO= z.infer<typeof loginSchema>;
export type forgetPasswordDTO= z.infer<typeof forgetPasswordSchema>;