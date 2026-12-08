import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Pagination from '../../components/Pagination'
import "./librarian.css"

const API = "http://localhost:7000/librarian"
const LIMIT = 5 // records per page (same number as the backend)

const Category = () => {
    const [categories, setCategories] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    // inline edit
    const [editId, setEditId] = useState("")
    const [editName, setEditName] = useState("")

    // change this number to load the list again
    const [reload, setReload] = useState(0)

    async function getCategories() {
        try {
            setLoading(true)
            setError("")
            const res = await axios.get(`${API}/categories?page=${page}`, { withCredentials: true })
            if (res.data.success) {
                setCategories(res.data.category)
                setTotalPages(res.data.totalPages)
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not load categories")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCategories()
    }, [page, reload])

    function startEdit(category) {
        setEditId(category._id)
        setEditName(category.name)
        setError("")
        setMessage("")
    }

    function cancelEdit() {
        setEditId("")
        setEditName("")
    }

    async function saveEdit(id) {
        try {
            setError("")
            const res = await axios.put(`${API}/update-category/${id}`, { name: editName }, { withCredentials: true })
            if (res.data.success) {
                setMessage("Category updated")
                cancelEdit()
                setReload(reload + 1)
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not update category")
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this category?")) return
        try {
            setError("")
            setMessage("")
            const res = await axios.delete(`${API}/delete-category/${id}`, { withCredentials: true })
            if (res.data.success) {
                setMessage("Category deleted")
                // last item of this page deleted -> go to the previous page
                if (categories.length === 1 && page > 1) {
                    setPage(page - 1)
                } else {
                    setReload(reload + 1)
                }
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not delete category")
        }
    }

    return (
        <div className="lib-page">
            <div className="lib-top">
                <h2 className="lib-title">Categories</h2>
                <Link to="/lib-dashboard/add-category" className="lib-btn">+ Add Category</Link>
            </div>

            {error && <p className="lib-error">{error}</p>}
            {message && <p className="lib-success">{message}</p>}

            {loading ? (
                <p className="lib-loading">Loading...</p>
            ) : categories.length === 0 ? (
                <p className="lib-empty">No categories found</p>
            ) : (
                <div className="lib-table-wrap">
                    <table className="lib-table">
                        <thead>
                            <tr>
                                <th>No.</th>
                                <th>Category Name</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((category, index) => (
                                <tr key={category._id}>
                                    {/* numbering continues on every page: 6, 7, 8 ... */}
                                    <td>{(page - 1) * LIMIT + index + 1}</td>

                                    <td>
                                        {editId === category._id ? (
                                            <input
                                                className="lib-edit-input"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                            />
                                        ) : (
                                            category.name
                                        )}
                                    </td>

                                    <td>
                                        {editId === category._id ? (
                                            <>
                                                <button className="lib-btn-small lib-btn-green" onClick={() => saveEdit(category._id)}>Save</button>
                                                <button className="lib-btn-small lib-btn-gray" onClick={cancelEdit}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className="lib-btn-small" onClick={() => startEdit(category)}>Edit</button>
                                                <button className="lib-btn-small lib-btn-red" onClick={() => handleDelete(category._id)}>Delete</button>
                                            </>
                                        )}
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

export default Category
