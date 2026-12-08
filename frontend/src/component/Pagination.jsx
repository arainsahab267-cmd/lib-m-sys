import React from 'react'
import "../pages/librarian/librarian.css"

// Previous / page numbers / Next
const Pagination = ({ page, totalPages, setPage }) => {
    if (totalPages < 1) return null

    const pageNumbers = []
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i)
    }

    return (
        <div className="lib-pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
            </button>

            {pageNumbers.map((number) => (
                <button
                    key={number}
                    className={number === page ? "active" : ""}
                    onClick={() => setPage(number)}
                >
                    {number}
                </button>
            ))}

            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                Next
            </button>
        </div>
    )
}

export default Pagination
