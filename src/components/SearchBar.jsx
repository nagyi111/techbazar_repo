import React from 'react'

export const SearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <input
            type="search"
            placeholder="Keresés terméknév alapján..."
            className="input input-bordered w-full max-w-md"
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}

        />
    )
}

