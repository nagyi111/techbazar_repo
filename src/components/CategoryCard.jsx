import React from 'react'
import * as Icons from 'react-icons/fa6'

export const CategoryCard = ({ category }) => {

    const Icon = Icons[category.icon]

    return (
        <div className="bg-slate-600 rounded-md p-4 text-white">

            {Icon && <Icon className="text-2xl mb-2" />}

            <h2 className="text-yellow-300 font-semibold">
                {category.name}
            </h2>

            <p className="text-sm mt-2">
                {category.description}
            </p>

        </div>
    )
}