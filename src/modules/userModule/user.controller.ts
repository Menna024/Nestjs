import {Router} from 'express';
import { UserServices } from './user.service';

import { signupValidation } from './user.validation';
import { validation } from '../../middleware/validation.middleware';
import { ZodObject } from 'zod';
import { auth } from '../../middleware/auth.middleware';

const router = Router();
const userServices = new UserServices();

router.post('/signup',validation(signupValidation as ZodObject), userServices.signup);
router.post('/login', auth,userServices.login);
router.post('/refresh-token', userServices.refreshToken);
router.post('/upload-profile-image', auth, userServices.uploadSingleFile);
router.post('/upload-multiple-imaages', auth, userServices.uploadMultipleFiles);
export default router;
