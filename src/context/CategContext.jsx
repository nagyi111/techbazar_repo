import { createContext, useEffect, useState } from 'react'
import { getCategories, getConditions } from '../api'

export const CategContext = createContext()

export const CategProvider = ({ children }) => {
    const [categories, setCategories] = useState([])
    const [conditions, setConditions] = useState([])

    useEffect(() => {
        getCategories().then(setCategories)
        getConditions().then(setConditions)
    }, [])

    return (
        <CategContext.Provider value={{ categories, conditions }}>
            {children}
        </CategContext.Provider>
    )
}