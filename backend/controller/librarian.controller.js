import fs from "fs"
import path from "path"
import categoryModel from "../model/category.model.js"
import bookModel from "../model/book.model.js"
import { imagePath } from "../services/moveFile.js"

// ------------------------------------------------------------
// small helper functions
// ------------------------------------------------------------

// same error response everywhere
function sendError(res, error) {
    console.log(error)
    const status = error.name === "ValidationError" || error.name === "CastError" ? 400 : 500
    return res.status(status).json({
        success: false,
        message: error.message
    })
}

// delete one image file from uploads/images
function deleteImage(fileName) {
    if (!fileName) return
    fs.unlink(path.join(imagePath, fileName), () => { })
}

// make the search text safe for a MongoDB regex
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// ------------------------------------------------------------
// DASHBOARD
// ------------------------------------------------------------
export async function dashboardStats(req, res) {
    try {
        const totalCategories = await categoryModel.countDocuments()
        const totalBooks = await bookModel.countDocuments()

        return res.status(200).json({
            success: true,
            message: "dashboard data fetched",
            totalCategories,
            totalBooks
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// ------------------------------------------------------------
// CATEGORY
// ------------------------------------------------------------

// create category
export async function createCategory(req, res) {
    try {
        const name = req.body.name ? req.body.name.trim() : ""
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "category name is required"
            })
        }

        // same name (any capital/small letters) not allowed
        const oldCategory = await categoryModel.findOne({
            name: { $regex: "^" + escapeRegex(name) + "$", $options: "i" }
        })
        if (oldCategory) {
            return res.status(400).json({
                success: false,
                message: "category already exists"
            })
        }

        const category = await categoryModel.create({ name })

        return res.status(201).json({
            success: true,
            message: "category created successfully",
            category
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// get categories
//   /categories?page=1     -> 5 categories of page 1
//   /categories?page=all   -> all categories (used by the Add Book dropdown)
export async function categories(req, res) {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = req.query.page === "all" ? 0 : 5
        const skip = (page - 1) * limit

        let category
        if (req.query.page === "all") {
            category = await categoryModel.find().sort({ name: 1 })
        } else {
            category = await categoryModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        }

        const totalCategory = await categoryModel.countDocuments()
        const totalPages = limit === 0 ? 1 : Math.ceil(totalCategory / limit)

        return res.status(200).json({
            success: true,
            message: "categories fetched successfully",
            category,
            totalCategory,
            totalPages
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// update category
export async function updateCategory(req, res) {
    try {
        const { id } = req.params
        const name = req.body.name ? req.body.name.trim() : ""
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "category name is required"
            })
        }

        // another category with the same name?
        const oldCategory = await categoryModel.findOne({
            _id: { $ne: id },
            name: { $regex: "^" + escapeRegex(name) + "$", $options: "i" }
        })
        if (oldCategory) {
            return res.status(400).json({
                success: false,
                message: "category already exists"
            })
        }

        const category = await categoryModel.findByIdAndUpdate(id, { name }, { new: true })
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "category not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "category updated successfully",
            category
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// delete category
export async function deleteCategory(req, res) {
    try {
        const { id } = req.params

        // category that has books cannot be deleted
        const booksCount = await bookModel.countDocuments({ categoryId: id })
        if (booksCount > 0) {
            return res.status(400).json({
                success: false,
                message: `this category has ${booksCount} book(s). Delete or change those books first`
            })
        }

        const category = await categoryModel.findByIdAndDelete(id)
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "category not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "category deleted successfully"
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// ------------------------------------------------------------
// BOOK
// ------------------------------------------------------------

// create book (with image)
export async function createBook(req, res) {
    try {
        const payload = {
            ...req.body,
            bookImage: req.file ? req.file.filename : ""
        }

        const category = await categoryModel.findById(payload.categoryId)
        if (!category) {
            deleteImage(payload.bookImage)
            return res.status(400).json({
                success: false,
                message: "selected category not found"
            })
        }

        const book = await bookModel.create(payload)

        return res.status(201).json({
            success: true,
            message: "book created successfully",
            book
        })
    } catch (error) {
        // book was not saved, so remove the uploaded image
        if (req.file) deleteImage(req.file.filename)
        return sendError(res, error)
    }
}

// get books with search + pagination
//   /books?page=1&search=harry
export async function books(req, res) {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = 5
        const skip = (page - 1) * limit
        const search = req.query.search ? req.query.search.trim() : ""

        // search by book title (capital/small letters do not matter)
        const filter = {}
        if (search) {
            filter.title = { $regex: escapeRegex(search), $options: "i" }
        }

        const totalBooks = await bookModel.countDocuments(filter)
        const totalPages = Math.ceil(totalBooks / limit)

        const bookList = await bookModel
            .find(filter)
            .populate("categoryId", "name")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)

        return res.status(200).json({
            success: true,
            message: "books fetched successfully",
            books: bookList,
            totalBooks,
            totalPages
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// get one book (used by the Edit Book page)
export async function getBook(req, res) {
    try {
        const book = await bookModel.findById(req.params.id)
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "book not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "book fetched successfully",
            book
        })
    } catch (error) {
        return sendError(res, error)
    }
}

// update book (image is optional)
export async function updateBook(req, res) {
    try {
        const book = await bookModel.findById(req.params.id)
        if (!book) {
            if (req.file) deleteImage(req.file.filename)
            return res.status(404).json({
                success: false,
                message: "book not found"
            })
        }

        const { title, author, price, quantity, categoryId } = req.body

        const category = await categoryModel.findById(categoryId)
        if (!category) {
            if (req.file) deleteImage(req.file.filename)
            return res.status(400).json({
                success: false,
                message: "selected category not found"
            })
        }

        const oldImage = book.bookImage

        book.title = title
        book.author = author
        book.price = price
        book.quantity = quantity
        book.categoryId = categoryId
        if (req.file) {
            book.bookImage = req.file.filename
        }

        await book.save()

        // new image saved, so remove the old one
        if (req.file) deleteImage(oldImage)

        return res.status(200).json({
            success: true,
            message: "book updated successfully",
            book
        })
    } catch (error) {
        if (req.file) deleteImage(req.file.filename)
        return sendError(res, error)
    }
}

// delete book (and its image)
export async function deleteBook(req, res) {
    try {
        const book = await bookModel.findByIdAndDelete(req.params.id)
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "book not found"
            })
        }

        deleteImage(book.bookImage)

        return res.status(200).json({
            success: true,
            message: "book deleted successfully"
        })
    } catch (error) {
        return sendError(res, error)
    }
}
