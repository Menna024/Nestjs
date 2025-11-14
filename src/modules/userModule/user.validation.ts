import z from "zod";

export const signupValidation = z.object({
    name: z.string().min(3).max(50),
    email: z.string().email(),
    password: z.string().min(8).max(50),
}).superRefine((data, ctx) => {
    if (data.name && data.name.length < 3) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Name must be at least 3 characters long',
        });
    }
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(20),
});

export const forgetPasswordSchema = z.object({
    email: z.string().email(),
});