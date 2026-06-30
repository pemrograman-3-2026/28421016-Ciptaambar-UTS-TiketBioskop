import express from "express"
import { createTicket, getMyTickets, getAllTickets, removeTicket, getBookedSeats } from "../controllers/ticket.controller.js"

const router = express.Router()

router.post('/ticket', createTicket)
router.get('/all', getAllTickets)
router.get('/my-ticket/:userId', getMyTickets)
router.get('/booked-seats/:scheduleId', getBookedSeats)
router.delete('/ticket/:id', removeTicket)

export default router