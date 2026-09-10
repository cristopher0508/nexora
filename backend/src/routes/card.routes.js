import Express from 'express'
import { createCard, showCard } from '../controllers/cards.controller.js'

const router = Express.Router()

router.post("/create-card", createCard)
router.get("/showCard/:user_id", showCard)

export default router