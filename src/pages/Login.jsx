import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth } from '../firebase'
import { useNavigate } from 'react-router'
import { saveUser } from '../api'

const provider = new GoogleAuthProvider() 

export const Login = () => {
    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            const result = await signInWithPopup(auth,provider)
            const success=await saveUser(result.user)
            if(success) navigate('/')
            else console.log('nem sikerült a mentés a users-be!')
        } catch (error) {
            console.log("Bejelentkezési hiba: ", error)
        }
    }

  return (
    <div className='p-4 text-center'>
        <button className='btn btn-accent p-4 m-auto' onClick={handleLogin}>Bejelentkezés Google fiókkal</button>
    </div>
  )
}