import { prisma } from "../lib/prisma.js"

export const createSchedule = async (req, res) => {
    try {
        const body = req.body

        const movie = await prisma.movie.findUnique({ where: { id: parseInt(body.movieId) } })
        if (!movie) return res.status(404).json({ message: "Movie not found" })

        await prisma.schedule.create({
            data: {
                movieId: parseInt(body.movieId),
                tanggal: new Date(body.tanggal),
                jam: body.jam
            }
        })

        res.json({ message: "Schedule created successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getSchedulesByMovie = async (req, res) => {
    try {
        const movieId = parseInt(req.params.movieId)
        const schedules = await prisma.schedule.findMany({
            where: { movieId },
            orderBy: { tanggal: 'asc' }
        })
        res.json(schedules)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAllSchedules = async (req, res) => {
    try {
        const schedules = await prisma.schedule.findMany({
            include: { movie: true },
            orderBy: { tanggal: 'asc' }
        })
        res.json(schedules)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const removeSchedule = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        await prisma.schedule.delete({ where: { id } })
        res.json({ message: "Schedule deleted successfully" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Schedule not found" })
        }
        res.status(500).json({ message: error.message })
    }
}
