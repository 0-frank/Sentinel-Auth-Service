import { Router } from "express";
import * as authCtrl from '../controllers/auth.controller.js'
import { checkDuplicateEmail } from "../middlewares/verigySignup.js";

const router = Router();

router.post('/register', [checkDuplicateEmail], authCtrl.signUp);
router.post('/login', authCtrl.signIn);

export default router;