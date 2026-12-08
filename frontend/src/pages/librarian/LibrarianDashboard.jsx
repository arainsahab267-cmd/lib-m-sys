import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import "./librarian.css"

const API = "http://localhost:7000/librarian"

const LibrarianDashboard = () => {
    const [stats, setStats] = useState({ totalCategories: 0, totalBooks: 0 })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function getStats() {
        try {
            setLoading(true)
            setError("")
            const res = await axios.get(`${API}/dashboard-stats`, { withCredentials: true })
            if (res.data.success) {
                setStats({
                    totalCategories: res.data.totalCategories,
                    totalBooks: res.data.totalBooks
                })
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Could not load dashboard data")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getStats()
    }, [])

    return (
        <div className="lib-page">
            <h2 className="lib-title">Librarian Dashboard</h2>

            {error && <p className="lib-error">{error}</p>}

            {loading ? (
                <p className="lib-loading">Loading...</p>
            ) : (
                <div className="lib-cards">
                    <div className="lib-card">
                        <h3>{stats.totalCategories}</h3>
                        <p>Total Categories</p>
                    </div>
                    <div className="lib-card">
                        <h3>{stats.totalBooks}</h3>
                        <p>Total Books</p>
                    </div>
                </div>
            )}

            <div className="lib-actions">
                <Link to="/lib-dashboard/add-category" className="lib-btn">+ Add Category</Link>
                <Link to="/lib-dashboard/add-book" className="lib-btn">+ Add Book</Link>
            </div>
        </div>
    )
}

export default LibrarianDashboard
