import { prisma } from "../lib/prisma.js"
import { existsSync, unlinkSync } from "fs"

const removeImage = (filename) => {
    if (filename && existsSync(`./uploads/${filename}`)) {
        unlinkSync(`./uploads/${filename}`)
    }
}

export const create = async (req, res) => {
    try {
        const body = req.body
        const filename = req.file ? req.file.filename : null

        await prisma.movie.create({
            data: {
                judul: body.judul,
                genre: body.genre,
                durasi: parseInt(body.durasi),
                rating: parseFloat(body.rating) || 0,
                ageRating: body.ageRating || "SU",
                director: body.director,
                synopsis: body.synopsis,
                lokasi: body.lokasi,
                harga: parseInt(body.harga) || 0,
                image: filename,
            }
        })

        res.json({ message: 'Movie created successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAll = async (req, res) => {
    try {
        const movies = await prisma.movie.findMany({
            include: { schedules: true }
        })
        res.json(movies)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getById = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const movie = await prisma.movie.findUnique({
            where: { id },
            include: { schedules: true }
        })
        if (!movie) return res.status(404).json({ message: "Movie not found" })
        res.json(movie)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const update = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) return res.status(400).json({ message: "Invalid movie ID" })

        const body = req.body

        const existing = await prisma.movie.findUnique({ where: { id } })
        if (!existing) return res.status(404).json({ message: "Movie not found" })

        let imageData = existing.image
        if (req.file) {
            removeImage(existing.image)
            imageData = req.file.filename
        }

        await prisma.movie.update({
            where: { id },
            data: {
                judul: body.judul ?? existing.judul,
                genre: body.genre ?? existing.genre,
                durasi: body.durasi ? parseInt(body.durasi) : existing.durasi,
                rating: body.rating ? parseFloat(body.rating) : existing.rating,
                ageRating: body.ageRating ?? existing.ageRating,
                director: body.director ?? existing.director,
                synopsis: body.synopsis ?? existing.synopsis,
                lokasi: body.lokasi ?? existing.lokasi,
                harga: body.harga ? parseInt(body.harga) : existing.harga,
                image: imageData,
            }
        })

        res.json({ message: 'Movie updated successfully' })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Movie not found" })
        }
        res.status(500).json({ message: error.message })
    }
}

export const remove = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) return res.status(400).json({ message: "Invalid movie ID" })

        const movie = await prisma.movie.findUnique({ where: { id } })
        if (movie) removeImage(movie.image)

        await prisma.movie.delete({ where: { id } })

        res.json({ message: 'Movie deleted successfully' })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Movie not found" })
        }
        res.status(500).json({ message: error.message })
    }
}