import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./librarian.css"

const API = "http://localhost:7000/librarian"

const AddBook = () => {
    const [book, setBook] = useState({
        title: "",
        author: "",
        price: "",
        quantity: "",
        categoryId: "",
    })
    const [category, setCategory] = useState([])
    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    // get all categories for the dropdown
    async function getCategory() {
        try {
            setLoading(true)
            const res = await axios.get(`${API}/categories?page=all`, { withCredentials: true })
            if (res.data.success) {
                setCategory(res.data.category)
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not load categories")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    // text / number / select fields
    function handleChange(e) {
        const { name, value } = e.target
        setBook({
            ...book,
            [name]: value
        })
    }

    // image field
    function handleImage(e) {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!image) {
            setError("Please choose a book image")
            return
        }
        try {
            setLoading(true)
            setError("")
            const formData = new FormData()
            formData.append("title", book.title)
            formData.append("author", book.author)
            formData.append("price", book.price)
            formData.append("quantity", book.quantity)
            formData.append("categoryId", book.categoryId)
            formData.append("bookImage", image)

            const res = await axios.post(`${API}/create-book`, formData, {
                withCredentials: true
            })
            if (res.data.success) {
                navigate("/lib-dashboard/books") // go to the book list
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not add book")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="lib-page">
            <h2 className="lib-title">Add Book</h2>

            <form className="lib-form" onSubmit={handleSubmit}>
                {error && <p className="lib-error">{error}</p>}

                <label>Book Title</label>
                <input type="text" name="title" value={book.title} onChange={handleChange} required />

                <label>Author</label>
                <input type="text" name="author" value={book.author} onChange={handleChange} required />

                <label>Price</label>
                <input type="number" name="price" min="0" value={book.price} onChange={handleChange} required />

                <label>Quantity</label>
                <input type="number" name="quantity" min="0" value={book.quantity} onChange={handleChange} required />

                <label>Category</label>
                <select name="categoryId" value={book.categoryId} onChange={handleChange} required>
                    <option value="">Select category</option>
                    {category.map((item) => (
                        <option key={item._id} value={item._id}>{item.name}</option>
                    ))}
                </select>
                {!loading && category.length === 0 && (
                    <p style={{ marginTop: 6 }}>
                        No categories yet. <Link to="/lib-dashboard/add-category">Add a category first</Link>
                    </p>
                )}

                <label>Book Image</label>
                <input type="file" accept="image/*" onChange={handleImage} />
                {preview && <img src={preview} alt="preview" className="lib-preview" />}

                <button type="submit" className="lib-btn" disabled={loading}>
                    {loading ? "Please wait..." : "Add Book"}
                </button>
                <button type="button" className="lib-btn lib-btn-gray" onClick={() => navigate("/lib-dashboard/books")}>
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default AddBook
