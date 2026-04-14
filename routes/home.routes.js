import { Router } from "express";
import { controllerRM } from "../controllers/controllerRM.controller.js";

const router = Router()

router.get("/",controllerRM)
export default router 