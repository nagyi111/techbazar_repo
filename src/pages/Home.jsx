import React, { useState, useEffect } from 'react'
import { getCategories } from '../api'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {

    const [categories, setCategories] = useState([])

    useEffect(() => {
        getCategories().then(data => setCategories(data))
    }, [])

    return (
        <div className='bg-amber-50  min-h-screen'>
            <div className="p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-2">

                {categories.map(category => (
                    <CategoryCard
                        key={category.id}
                        category={category}
                    />
                ))}

            </div>
        </div>
    )
}