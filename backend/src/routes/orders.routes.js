import Express from "express";
import { createOrders, bringOrders } from "../controllers/orders.controller.js";

const router = Express.Router()

router.post("/create-order", createOrders)
router.get("/showOrders/:buyer_id", bringOrders)

export default router