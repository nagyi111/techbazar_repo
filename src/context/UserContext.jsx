import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useEffect, useState, createContext } from 'react'
import { auth } from '../firebase'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [userData, setUserData] = useState(null)
    

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
            setUser(currentuser)
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])

    useEffect(() => {
        if (!user?.uid){
            setUserData(null)
            return
        }

        return onSnapshot(
            doc(db, 'users', user.uid),
            (snapshot) => {
                setUserData(
                    snapshot.exists()
                    ? {id: snapshot.id, ...snapshot.data()}
                    : null
                )
            },
            (error) => {
                console.error('Firestore user figyelési hiba: ', error)
            }
        )
    }, [user?.uid])

    const logoutUser = async () => {
        await signOut(auth)
    }

    return (
        <UserContext.Provider value={{
            user,
            logoutUser,
            isLoggedIn: !!user,
            loading,
            userData
        }}>
            {children}
        </UserContext.Provider>
    )
}