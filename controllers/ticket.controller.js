import { prisma } from "../lib/prisma.js"

export const createTicket = async (req, res) => {
    try {
        const body = req.body

        const user = await prisma.user.findUnique({ where: { id: parseInt(body.userId) } })
        if (!user) return res.status(404).json({ message: "User not found" })

        const movie = await prisma.movie.findUnique({ where: { id: parseInt(body.movieId) } })
        if (!movie) return res.status(404).json({ message: "Movie not found" })

        const schedule = await prisma.schedule.findUnique({ where: { id: parseInt(body.scheduleId) } })
        if (!schedule) return res.status(404).json({ message: "Schedule not found" })

        await prisma.ticket.create({
            data: {
                userId: parseInt(body.userId),
                movieId: parseInt(body.movieId),
                scheduleId: parseInt(body.scheduleId),
                jumlahTiket: parseInt(body.jumlahTiket),
                seats: body.seats || "",
            }
        })

        res.json({ message: "Ticket created successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getMyTickets = async (req, res) => {
    try {
        const userId = parseInt(req.params.userId)
        if (isNaN(userId)) return res.status(400).json({ message: "Invalid user ID" })

        const tickets = await prisma.ticket.findMany({
            where: { userId },
            include: {
                movie: true,
                schedule: true
            },
            orderBy: { tanggalPesan: 'desc' }
        })

        res.json(tickets)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAllTickets = async (req, res) => {
    try {
        const tickets = await prisma.ticket.findMany({
            include: {
                user: { select: { id: true, nama: true, email: true } },
                movie: true,
                schedule: true
            },
            orderBy: { tanggalPesan: 'desc' }
        })
        res.json(tickets)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const removeTicket = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) return res.status(400).json({ message: "Invalid ticket ID" })

        await prisma.ticket.delete({ where: { id } })

        res.json({ message: "Ticket deleted successfully" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Ticket not found" })
        }
        res.status(500).json({ message: error.message })
    }
}

export const getBookedSeats = async (req, res) => {
    try {
        const scheduleId = parseInt(req.params.scheduleId)
        if (isNaN(scheduleId)) return res.status(400).json({ message: "Invalid schedule ID" })

        const tickets = await prisma.ticket.findMany({
            where: { scheduleId },
            select: { seats: true }
        })

        
        const bookedSeats = []
        tickets.forEach(t => {
            if (t.seats) {
                const seatArray = t.seats.split(',').map(s => s.trim()).filter(Boolean)
                bookedSeats.push(...seatArray)
            }
        })

        res.json({ bookedSeats })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}