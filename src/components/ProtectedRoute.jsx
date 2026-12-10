import { useContext } from 'react'
import { Navigate } from 'react-router'
import { UserContext } from '../context/UserContext'

export const ProtectedRoute = ({ children }) => {

    const { isLoggedIn, loading } = useContext(UserContext)

    if (loading) {
        return <p>Betöltés...</p>
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    return children
}