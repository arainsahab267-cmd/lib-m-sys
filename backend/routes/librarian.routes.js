import express from "express"
import {
    dashboardStats,
    createCategory,
    categories,
    updateCategory,
    deleteCategory,
    createBook,
    books,
    getBook,
    updateBook,
    deleteBook
} from "../controller/librarian.controller.js"
import { checkLogin } from "../middleware/checkLogin.js"
import upload from "../services/moveFile.js"

const router = express.Router()

// dashboard
router.get("/dashboard-stats", checkLogin, dashboardStats)

// category
router.post("/create-category", checkLogin, createCategory)
router.get("/categories", categories)
router.put("/update-category/:id", checkLogin, updateCategory)
router.delete("/delete-category/:id", checkLogin, deleteCategory)

// book
router.post("/create-book", checkLogin, upload.single("bookImage"), createBook)
router.get("/books", books)
router.get("/book/:id", getBook)
router.put("/update-book/:id", checkLogin, upload.single("bookImage"), updateBook)
router.delete("/delete-book/:id", checkLogin, deleteBook)

export default router
