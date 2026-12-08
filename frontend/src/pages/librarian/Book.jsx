import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Pagination from '../../components/Pagination'
import "./librarian.css"

const API = "http://localhost:7000/librarian"
const IMAGE_URL = "http://localhost:7000/uploads/images/"

const Book = () => {
    const [books, setBooks] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    // searchInput = what the user is typing
    // search      = the word that is really being searched
    const [searchInput, setSearchInput] = useState("")
    const [search, setSearch] = useState("")

    // change this number to load the list again
    const [reload, setReload] = useState(0)

    const navigate = useNavigate()

    async function getBooks() {
        try {
            setLoading(true)
            setError("")
            const res = await axios.get(
                `${API}/books?page=${page}&search=${encodeURIComponent(search)}`,
                { withCredentials: true }
            )
            if (res.data.success) {
                setBooks(res.data.books)
                setTotalPages(res.data.totalPages)
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not load books")
        } finally {
            setLoading(false)
        }
    }

    // load books when page / search changes
    useEffect(() => {
        getBooks()
    }, [page, search, reload])

    // new search -> always start from page 1
    function handleSearch(e) {
        e.preventDefault()
        setSearch(searchInput.trim())
        setPage(1)
    }

    function handleClear() {
        setSearchInput("")
        setSearch("")
        setPage(1)
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this book?")) return
        try {
            setError("")
            setMessage("")
            const res = await axios.delete(`${API}/delete-book/${id}`, { withCredentials: true })
            if (res.data.success) {
                setMessage("Book deleted")
                // last book of this page deleted -> go to the previous page
                if (books.length === 1 && page > 1) {
                    setPage(page - 1)
                } else {
                    setReload(reload + 1)
                }
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not delete book")
        }
    }

    return (
        <div className="lib-page">
            <div className="lib-top">
                <h2 className="lib-title">Books</h2>
                <Link to="/lib-dashboard/add-book" className="lib-btn">+ Add Book</Link>
            </div>

            {/* search bar */}
            <form className="lib-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search by book title..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <button type="submit" className="lib-btn">Search</button>
                {search && (
                    <button type="button" className="lib-btn lib-btn-gray" onClick={handleClear}>Clear</button>
                )}
            </form>

            {error && <p className="lib-error">{error}</p>}
            {message && <p className="lib-success">{message}</p>}

            {loading ? (
                <p className="lib-loading">Loading...</p>
            ) : books.length === 0 ? (
                <p className="lib-empty">No books found</p>
            ) : (
                <div className="lib-table-wrap">
                    <table className="lib-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Category</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book._id}>
                                    <td>
                                        {book.bookImage ? (
                                            <img src={IMAGE_URL + book.bookImage} alt={book.title} className="lib-book-img" />
                                        ) : (
                                            "No image"
                                        )}
                                    </td>
                                    <td>{book.title}</td>
                                    <td>{book.author}</td>
                                    <td>{book.price}</td>
                                    <td>{book.quantity}</td>
                                    <td>{book.categoryId ? book.categoryId.name : "-"}</td>
                                    <td>
                                        <button className="lib-btn-small" onClick={() => navigate(`/lib-dashboard/edit-book/${book._id}`)}>Edit</button>
                                        <button className="lib-btn-small lib-btn-red" onClick={() => handleDelete(book._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </div>
    )
}

export default Book
