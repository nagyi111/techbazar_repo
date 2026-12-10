import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useEffect, useState, createContext } from 'react'
import { auth } from '../firebase'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
            setUser(currentuser)
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }

    return (
        <UserContext.Provider value={{
            user,
            logoutUser,
            isLoggedIn: !!user,
            loading
        }}>
            {children}
        </UserContext.Provider>
    )
}