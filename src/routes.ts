
import { Router } from "express";
import userRoutes from "./modules/userModule/user.controller";

const router = Router();

router.use('/users', userRoutes);
export default router;