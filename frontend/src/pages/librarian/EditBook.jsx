import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import "./librarian.css"

const API = "http://localhost:7000/librarian"
const IMAGE_URL = "http://localhost:7000/uploads/images/"

const EditBook = () => {
    const { id } = useParams() // book id from the URL
    const navigate = useNavigate()

    const [book, setBook] = useState({
        title: "",
        author: "",
        price: "",
        quantity: "",
        categoryId: "",
    })
    const [category, setCategory] = useState([])
    const [oldImage, setOldImage] = useState("")
    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // load the book + categories
    async function loadData() {
        try {
            setLoading(true)
            setError("")
            const bookRes = await axios.get(`${API}/book/${id}`, { withCredentials: true })
            const categoryRes = await axios.get(`${API}/categories?page=all`, { withCredentials: true })

            const data = bookRes.data.book
            setBook({
                title: data.title,
                author: data.author,
                price: data.price,
                quantity: data.quantity,
                categoryId: data.categoryId,
            })
            setOldImage(data.bookImage)
            setCategory(categoryRes.data.category)
        } catch (err) {
            setError(err?.response?.data?.message || "Could not load the book")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    function handleChange(e) {
        const { name, value } = e.target
        setBook({
            ...book,
            [name]: value
        })
    }

    function handleImage(e) {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            setLoading(true)
            setError("")
            const formData = new FormData()
            formData.append("title", book.title)
            formData.append("author", book.author)
            formData.append("price", book.price)
            formData.append("quantity", book.quantity)
            formData.append("categoryId", book.categoryId)
            if (image) {
                formData.append("bookImage", image) // only if a new image is chosen
            }

            const res = await axios.put(`${API}/update-book/${id}`, formData, {
                withCredentials: true
            })
            if (res.data.success) {
                navigate("/lib-dashboard/books")
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not update book")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="lib-page">
            <h2 className="lib-title">Edit Book</h2>

            <form className="lib-form" onSubmit={handleSubmit}>
                {error && <p className="lib-error">{error}</p>}
                {loading && <p className="lib-loading">Loading...</p>}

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

                <label>Book Image (choose a new one only if you want to change it)</label>
                <input type="file" accept="image/*" onChange={handleImage} />
                {preview ? (
                    <img src={preview} alt="new" className="lib-preview" />
                ) : (
                    oldImage && <img src={IMAGE_URL + oldImage} alt="current" className="lib-preview" />
                )}

                <button type="submit" className="lib-btn" disabled={loading}>
                    {loading ? "Please wait..." : "Update Book"}
                </button>
                <button type="button" className="lib-btn lib-btn-gray" onClick={() => navigate("/lib-dashboard/books")}>
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default EditBook
