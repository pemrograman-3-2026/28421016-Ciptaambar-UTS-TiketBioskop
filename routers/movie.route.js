import multer from "multer"
import express from "express"
import path from "path"
import { create, getAll, getById, update, remove } from "../controllers/movie.controller.js"

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname)
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + ext)
    }
})

const upload = multer({ storage: storage })

const router = express.Router()

router.post('/create', upload.single('image'), create)
router.get('/movies', getAll)
router.get('/:id', getById)
router.put('/update/:id', upload.single('image'), update)
router.delete('/delete/:id', remove)

export default router