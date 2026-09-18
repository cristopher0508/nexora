import Express from "express";
import { createOrders } from "../controllers/orders.controller.js";

const router = Express.Router()

router.post("/create-order", createOrders)

export default router