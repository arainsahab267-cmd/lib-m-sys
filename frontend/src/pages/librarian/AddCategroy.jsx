import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import "./librarian.css"

const API = "http://localhost:7000/librarian"

const AddCategroy = () => {
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            setLoading(true)
            setError("")
            const res = await axios.post(`${API}/create-category`, { name }, { withCredentials: true })
            if (res.data.success) {
                setName("")
                navigate("/lib-dashboard/category") // go to the category list
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not add category")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="lib-page">
            <h2 className="lib-title">Add Category</h2>

            <form className="lib-form" onSubmit={handleSubmit}>
                {error && <p className="lib-error">{error}</p>}

                <label>Category Name</label>
                <input
                    type="text"
                    placeholder="e.g. Science"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <button type="submit" className="lib-btn" disabled={loading}>
                    {loading ? "Saving..." : "Add Category"}
                </button>
                <button type="button" className="lib-btn lib-btn-gray" onClick={() => navigate("/lib-dashboard/category")}>
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default AddCategroy
