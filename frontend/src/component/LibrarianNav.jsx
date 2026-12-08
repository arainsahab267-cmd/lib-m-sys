    import React from 'react'
    import { NavLink } from 'react-router-dom'
    import "../pages/librarian/librarian.css"

    const LibrarianNav = () => {
        return (
            <nav className="lib-nav">
                <NavLink to="/lib-dashboard" end>Dashboard</NavLink>
                <NavLink to="/lib-dashboard/category">Categories</NavLink>
                <NavLink to="/lib-dashboard/books">Books</NavLink>

                {/* if your old LibrarianNav had a Logout button, paste it here */}
            </nav>
        )
    }

    export default LibrarianNav
