import Express from 'express';
import { register, login } from '../controllers/auth.controller.js';
import { createProfile, showCompanyProfile } from '../controllers/profile.controller.js';

import upload from '../config/multer.js'

const router = Express.Router()

router.post("/create-user", register)
router.post("/login", login)
router.post("/create-profile",upload.single('photo'), createProfile)
router.get("/cprofile/:id", showCompanyProfile)

export default router