import React, { useContext } from 'react'
import { CategoryCard } from '../components/CategoryCard'
import { CategContext } from '../context/CategContext'

export const Home = () => {
    const { categories } = useContext(CategContext)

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