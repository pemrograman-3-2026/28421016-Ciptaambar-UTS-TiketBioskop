import express from "express"
import { createSchedule, getSchedulesByMovie, getAllSchedules, removeSchedule } from "../controllers/schedule.controller.js"

const router = express.Router()

router.post('/create', createSchedule)
router.get('/all', getAllSchedules)
router.get('/movie/:movieId', getSchedulesByMovie)
router.delete('/:id', removeSchedule)

export default router
